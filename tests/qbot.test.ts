import { test, expect } from "bun:test"
import { dispatchEvent } from "@tencent-connect/qqbot-nodejs/protocol"
import type { QrConnectCallbacks } from "@tencent-connect/qqbot-connector"
import {
  h,
  type Context,
  type BotOptions,
  type BotSender,
  type Incoming,
  type Meta,
} from "../pi-bot/sdk"
import { adapter } from "../src/adapter"
import { Api, platformParams } from "../src/api"
import { incoming, readMedia, fragments, peer } from "../src/segments"
import { Delivery } from "../src/outbound"
import { registerLogin } from "../src/login"

const credentials = { bot: "qbot", appId: "12345", clientSecret: "test-only" }
function fixture(config: Record<string, unknown> = {}) {
  const owner = new AbortController(),
    store = new Map(),
    actions = new Map<string, (body?: unknown) => any>()
  const cleanup: Function[] = []
  const received: Omit<Incoming, "bot">[] = []
  const broadcasts: any[] = []
  let send!: BotSender,
    options!: BotOptions,
    listener: ((m: Omit<Incoming, "bot">) => Promise<void>) | undefined
  const values = {
    ...credentials,
    transport: "WebSocket",
    onlyAt: true,
    inlineMedia: true,
    guilds: true,
    ...config,
  }
  const updates: unknown[] = []
  const logs: string[] = []
  const record = (level: string) => (message: string) => logs.push(level + " " + message)
  const ctx = {
    id: "pi-bot-qbot",
    log: {
      debug: record("debug"),
      info: record("info"),
      warn: record("warn"),
      error: record("error"),
    },
    config: values,
    values,
    signal: owner.signal,
    get: (k: string) => store.get(k),
    set: (k: string, v: unknown) => store.set(k, v),
    dispose: (fn: Function) => cleanup.push(fn),
    ui: () => {},
    settings: {
      get: () => ({ revision: "original" }),
      update: async (...args: unknown[]) => {
        updates.push(args)
      },
    },
    action: (name: string, fn: Function) => actions.set(name, fn as any),
    handle: () => {},
    emit: async (...args: unknown[]) => {
      broadcasts.push(args)
    },
    bot(id: string, fn: BotSender, opts: BotOptions) {
      send = fn
      options = opts
      return async (m: Omit<Incoming, "bot">) => {
        received.push(m)
        await listener?.(m)
      }
    },
  } as unknown as Context
  return {
    ctx,
    logs,
    store,
    actions,
    received,
    broadcasts,
    updates,
    get options() {
      return options
    },
    listen(fn: typeof listener) {
      listener = fn
    },
    send: (channel: string, segments: Parameters<typeof h.message>[0], quote?: string) =>
      send({ bot: "qbot", channel, quote, ...h.message(segments) }, {
        signal: owner.signal,
      } as Meta),
    async close() {
      owner.abort()
      for (const f of cleanup.reverse()) await f()
    },
  }
}
async function waitUntil(fn: () => unknown) {
  for (let i = 0; i < 250; i++) {
    if (fn()) return
    await Bun.sleep(12)
  }
  throw Error("timeout waiting for fixture")
}

test("QR image only, expiration, cancellation, secret stored server-side with the original revision", async () => {
  const f = fixture({ appId: "", clientSecret: "" })
  let cb!: QrConnectCallbacks,
    stops = 0
  registerLogin(f.ctx, (callbacks, opts) => {
    cb = callbacks
    expect(opts?.displayQrCodeToConsole).toBeFalse()
    cb.onQrDisplayed?.("https://example.org/qq")
    return () => {
      stops++
    }
  })
  const run = f.actions.get("login")!,
    poll = f.actions.get("login-status")!
  try {
    const id = run().id
    expect(run().id).toBe(id)
    await waitUntil(() => poll().phase === "waiting")
    expect(poll().image).toStartWith("data:image/png;base64,")
    cb.onQrExpired?.()
    expect(poll().image).toBeUndefined()
    const old = cb
    f.actions.get("cancel-login")!({ id })
    expect(stops).toBe(1)
    run()
    old.onSuccess([{ appId: "444", appSecret: "wrong" }])
    expect(f.updates).toHaveLength(0)
    cb.onSuccess([{ appId: "123", appSecret: "never-expose" }])
    expect(JSON.stringify(poll())).not.toContain("never-expose")
    expect(f.updates).toEqual([
      ["pi-bot-qbot", { appId: "123", clientSecret: "never-expose" }, "original"],
    ])
  } finally {
    await f.close()
  }
  expect(stops).toBe(2)
  expect(f.logs).toContain("info QQ 扫码授权通过，正在保存配置")
  expect(f.logs.join(" ")).not.toMatch(/never-expose|example\.org|wrong|123|444|base64/)
})
test("keep a group mention only when stripping it would leave no message", () => {
  function group(content: string, extra = {}, type = "GROUP_AT_MESSAGE_CREATE") {
    const event = dispatchEvent(
      type,
      {
        id: "m",
        group_openid: "g",
        author: { member_openid: "member" },
        content,
        ...extra,
      },
      "test",
    )
    if (event.action !== "message") throw Error()
    return incoming(event.msg, true, "self")
  }
  const mentions = [{ member_openid: "self", nickname: "小派", is_you: true }]
  for (const content of [" <@!self> ", "<@self>", ""]) {
    expect(group(content, { mentions }, "GROUP_MESSAGE_CREATE")).toMatchObject({
      text: "@小派",
      segments: [{ type: "at", id: "self", name: "小派" }],
    })
  }
  expect(group("  ")?.segments).toEqual([h.at("self", "机器人")])
  expect(group(" <@!self> hello", { mentions })?.segments).toEqual([h.text("hello")])
  const image = group("<@self>", {
    mentions,
    attachments: [{ content_type: "image/png", url: "https://gchat.qpic.cn/image.png" }],
  })
  expect(image?.segments?.map((p) => p.type)).toEqual(["image"])
  expect(group(" ", {}, "GROUP_MESSAGE_CREATE")).toBeUndefined()
  expect(group("<@self>", { author: { member_openid: "self" } })).toBeUndefined()
})

test("QQ type 6 stickers round trip alongside ordinary faces", () => {
  const ext = Buffer.from(JSON.stringify({ text: "[挥手]" })).toString("base64")
  const tag = '<faceType=6,faceId="pack-42",ext="' + ext + '">'
  const content = "hi<emoji:14>" + tag + '<faceType=6,faceId="14",ext="bad">!'
  const event = dispatchEvent(
    "GROUP_AT_MESSAGE_CREATE",
    {
      id: "sticker",
      group_openid: "g",
      author: { member_openid: "u" },
      content,
    },
    "test",
  )
  if (event.action !== "message") throw Error()
  const msg = incoming(event.msg, true)!
  expect(msg.segments).toEqual([
    h.text("hi"),
    h.face("14"),
    h.sticker("pack-42", "挥手"),
    h.sticker("14"),
    h.text("!"),
  ])
  expect(msg.text).toBe("hi[表情 14][贴纸 挥手][贴纸 14]!")
  expect(incoming({ ...event.msg, content: tag.replace("pack-42", "") }, true)?.text).toBe(
    "[贴纸 挥手]",
  )
  const send = (parts: Parameters<typeof h.message>[0]) =>
    fragments({ bot: "qbot", channel: msg.channel, ...h.message(parts) }, peer(msg.channel))
  expect(send(msg.segments!)).toEqual([{ content: content.replace('"bad"', '""') }])
  const long = "字".repeat(1899)
  expect(send([h.text(long), h.sticker("pack-42", "挥手")])).toEqual([
    { content: long },
    { content: tag },
  ])
  expect(() => send([h.sticker('a">')])).toThrow("贴纸")
})

test("type 6 consumes only matching images and retains the inline media reference", () => {
  const ext = Buffer.from(JSON.stringify({ text: "" })).toString("base64")
  const tag = '<faceType=6,faceId="0",ext="' + ext + '">'
  const src = "https://multimedia.nt.qq.com.cn/test"
  const event = dispatchEvent(
    "GROUP_AT_MESSAGE_CREATE",
    {
      id: "s",
      group_openid: "g",
      author: { member_openid: "u" },
      content: "<@self> A" + tag + "B<emoji:6>" + tag,
      attachments: [
        { url: "https://example.org/plain", content_type: "image/png", faceType: 1 },
        { url: "https://example.org/a.wav", content_type: "audio/wav" },
        { url: src, content_type: "image/jpeg", size: 120, filename: "attachment.jpg" },
        { url: src + "2", content_type: "image/gif", size: 33 },
      ],
    },
    "test",
  )
  if (event.action !== "message") throw Error()
  const msg = incoming(event.msg, true, "self")!
  expect(msg.segments).toMatchObject([
    h.text("A"),
    { type: "sticker", id: "0", src, ref: "qq-cdn", size: 120, options: { mime: "image/jpeg" } },
    h.text("B"),
    { type: "face", id: "6" },
    { type: "sticker", src: src + "2", options: { mime: "image/gif" } },
    { type: "image", src: "https://example.org/plain" },
    { type: "audio" },
  ])
  expect(msg.text).toBe("A[贴纸 0]B[表情 6][贴纸 0][图片][语音]")
  const remote = incoming(event.msg, false, "self")!.segments![1]!
  expect(remote.type === "sticker" && remote.ref).toBeUndefined()
})

test("direct, guild and group segments, names and safe attachments", async () => {
  const event = dispatchEvent(
    "GROUP_AT_MESSAGE_CREATE",
    {
      id: "m1",
      group_openid: "g",
      author: { member_openid: "member" },
      content: "<@!self> /ask <@p><emoji:42>",
      mentions: [
        { id: "self", is_you: true },
        { id: "p", username: "Alice" },
      ],
      attachments: [
        { content_type: "image/png", url: "//gchat.qpic.cn/p.png" },
        {
          content_type: "audio/silk",
          url: "https://multimedia.nt.qq.com/a",
          voice_wav_url: "https://multimedia.nt.qq.com/a.wav",
        },
        { content_type: "video/mp4", url: "https://example.org/a.mp4" },
        {
          content_type: "application/pdf",
          url: "https://example.org/file.pdf",
          filename: "file.pdf",
        },
      ],
    },
    "test",
  )
  if (event.action !== "message") throw Error()
  const result = incoming(event.msg, true)!
  expect(result.channel).toBe("group:g")
  expect(result.text).toStartWith("/ask @Alice")
  expect(result.segments!.map((p) => p.type)).toEqual([
    "text",
    "at",
    "face",
    "image",
    "audio",
    "video",
    "file",
  ])
  expect(result.segments![4]).toMatchObject({
    src: "https://multimedia.nt.qq.com/a.wav",
    ref: "qq-cdn",
  })
  const foreign = "https://multimedia.nt.qq.com.example.org/file"
  expect(
    await readMedia({ type: "file", src: foreign, ref: "qq-cdn" }, AbortSignal.timeout(1000)),
  ).toBe(foreign)
  expect(() => peer("group:../abc")).toThrow()
  expect(() => platformParams({ method: "GET", path: "//example.org/" })).toThrow()
  expect(() =>
    fragments(
      {
        bot: "qbot",
        channel: "dm:u",
        ...h.message([h.text("a"), h.audio("https://example.org/audio")]),
      },
      peer("dm:u"),
    ),
  ).toThrow()
  for (const [type, channel] of [
    ["AT_MESSAGE_CREATE", "channel:c"],
    ["DIRECT_MESSAGE_CREATE", "dm:g"],
  ] as const) {
    const ev = dispatchEvent(
      type,
      {
        id: "m",
        author: { id: "u" },
        channel_id: "c",
        guild_id: "g",
        content: "hi",
        message_reference: { message_id: "first" },
      },
      "test",
    )
    expect(ev.action === "message" && incoming(ev.msg, true)).toMatchObject({
      channel,
      quote: "first",
    })
  }
})
test("singleflight access_token, retry on 401 and error redaction", async () => {
  let tokens = 0
  const s = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(req) {
      if (req.url.endsWith("getAppAccessToken"))
        return Response.json({ access_token: "token" + ++tokens, expires_in: "7200" })
      if (req.url.endsWith("/err"))
        return Response.json({ code: 99, message: "sensitive" }, { status: 403 })
      if (req.headers.get("Authorization") === "QQBot token1")
        return new Response("", { status: 401 })
      return Response.json({ ok: true })
    },
  })
  try {
    const api = new Api("123", "secret", new AbortController().signal, {
      token: s.url.origin,
      base: s.url.origin,
    })
    await Promise.all(
      Array.from({ length: 5 }, () => api.request({ method: "GET", path: "/test" })),
    )
    expect(tokens).toBe(2)
    await expect(api.request({ method: "GET", path: "/err" })).rejects.toThrow(
      "QQ API 请求失败，HTTP 403，平台错误码 99",
    )
  } finally {
    s.stop(true)
  }
})
test("active sends preserve reply quota and only definite rejections trigger one fallback", async () => {
  const f = fixture()
  const requests: any[] = []
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    async fetch(req) {
      if (req.url.endsWith("getAppAccessToken")) return Response.json({ access_token: "test" })
      const body = (await req.json()) as Record<string, unknown>
      requests.push(body)
      if (body.content === "missing") return Response.json({})
      if (body.content === "timeout") return new Response(null, { status: 408 })
      if (body.content === "gateway") return new Response(null, { status: 502 })
      if (body.content === "both fail") return Response.json({ code: 101 }, { status: 403 })
      if (body.content === "ok" || body.msg_id) return Response.json({ id: "sent" })
      return Response.json({ err_code: 100 })
    },
  })
  try {
    const api = new Api("123", "secret", f.ctx.signal, {
      base: server.url.origin,
      token: server.url.origin,
    })
    const delivery = new Delivery(api, false, f.ctx, "anchors")
    const send = (text: string, quote?: string) =>
      delivery.send({ bot: "qbot", channel: "group:g", text, quote }, f.ctx.signal)
    const receive = (id: string, age = 0) =>
      delivery.receive(
        "group:g",
        id,
        new Date(Date.now() - age).toISOString(),
        undefined,
        async () => {},
      )
    await expect(send("no anchor")).rejects.toThrow("100")
    await receive("old", 3600001)
    await expect(send("expired")).rejects.toThrow("100")
    await receive("new")
    await send("ok", "new")
    expect(requests[2]).toEqual({
      content: "ok",
      msg_type: 0,
      message_reference: { message_id: "new" },
    })
    for (const text of ["missing", "timeout", "gateway"]) await expect(send(text)).rejects.toThrow()
    expect(requests).toHaveLength(6)
    for (let i = 0; i < 4; i++) {
      await send("retry")
      expect(requests.at(-2)).toEqual({ content: "retry", msg_type: 0 })
      expect(requests.at(-1).msg_id).toBe("new")
    }
    await expect(send("exhausted")).rejects.toThrow("100")
    expect(requests).toHaveLength(15)
    await receive("next")
    await expect(send("both fail")).rejects.toThrow("101")
    expect(requests).toHaveLength(17)
    expect(requests.at(-1).msg_id).toBe("next")
    expect(f.logs.filter((line) => line.includes("改用被动回复"))).toHaveLength(5)
    expect(f.logs).toContain("error QQ 消息发送失败，HTTP 403")
    expect(f.logs).toContain("error QQ 消息发送失败，HTTP 502")
    expect(f.logs.join(" ")).not.toMatch(/no anchor|both fail|missing|group:g|secret/)
    const stop = new AbortController()
    stop.abort()
    const count = f.logs.length
    await expect(
      delivery.send({ bot: "qbot", channel: "group:g", text: "cancelled" }, stop.signal),
    ).rejects.toThrow()
    expect(f.logs).toHaveLength(count)
  } finally {
    await f.close()
    server.stop(true)
  }
})

test("real gateway handshake, active first and passive reply sequence, media, mentions, blocked users and shutdown", async () => {
  const f = fixture({ users: "u", rooms: "c2c:u,group:g" })
  const bodies: any[] = [],
    frames: any[] = []
  let disconnected = false
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    async fetch(req, s) {
      const path = new URL(req.url).pathname
      if (path === "/ws" && s.upgrade(req)) return
      if (path === "/app/getAppAccessToken")
        return Response.json({ access_token: "gateway-token", expires_in: 7200 })
      if (req.headers.get("Authorization") !== "QQBot gateway-token")
        return new Response("", { status: 403 })
      if (path === "/gateway") return Response.json({ url: "ws://127.0.0.1:" + s.port + "/ws" })
      const body = await req.json()
      bodies.push({ path, body })
      if (path.endsWith("/messages") && !(body as { msg_id?: string }).msg_id)
        return Response.json({ code: 101 }, { status: 403 })
      return Response.json(
        path.endsWith("/files") ? { file_info: "upload" } : { id: "reply-" + bodies.length },
      )
    },
    websocket: {
      open(ws) {
        ws.send(JSON.stringify({ op: 10, d: { heartbeat_interval: 800 } }))
      },
      close() {
        disconnected = true
      },
      message(ws, data) {
        const frame = JSON.parse(String(data))
        frames.push(frame)
        if (frame.op === 1) ws.send(JSON.stringify({ op: 11, d: null }))
        if (frame.op !== 2) return
        let seq = 0
        const emit = (t: string, d: unknown) => ws.send(JSON.stringify({ op: 0, t, d, s: ++seq }))
        emit("READY", { session_id: "session", user: { id: "self", username: "My Bot" } })
        const msg = {
          id: "m1",
          author: { user_openid: "u" },
          content: "hello",
          timestamp: new Date().toISOString(),
        }
        emit("C2C_MESSAGE_CREATE", msg)
        emit("C2C_MESSAGE_CREATE", msg)
        emit("C2C_MESSAGE_CREATE", { ...msg, id: "m2", author: { user_openid: "blocked" } })
        const group = { ...msg, id: "m3", group_openid: "g", author: { member_openid: "u" } }
        emit("GROUP_MESSAGE_CREATE", group)
        emit("GROUP_AT_MESSAGE_CREATE", { ...group, id: "m4" })
        emit("GROUP_MESSAGE_CREATE", { ...group, id: "other", content: "<@someone>" })
        emit("GROUP_MESSAGE_CREATE", { ...group, id: "pure", content: "<@!self>" })
        emit("GROUP_MESSAGE_CREATE", { ...group, id: "app", content: "<@12345>" })
      },
    },
  })
  try {
    f.listen(async (m) => {
      if (m.channel === "c2c:u")
        await f.send(m.channel, [h.text("answer"), h.image("data:image/png;base64,AQID")])
    })
    await adapter(f.ctx, { base: server.url.origin, token: server.url.origin })
    await waitUntil(() => bodies.length === 5)
    expect(frames[0].d.token).toBe("QQBot gateway-token")
    expect(f.options.status?.().online).toBeTrue()
    expect(f.options.status?.().segments).toContain("sticker")
    await waitUntil(() => f.received.length >= 4)
    expect(f.received.map((m) => m.id)).toEqual(["m1", "m4", "pure", "app"])
    expect(f.received[2]?.segments).toEqual([h.at("self", "机器人")])
    expect(f.received[3]?.segments).toEqual([h.at("12345", "机器人")])
    expect(bodies[0].body).toEqual({ msg_type: 0, content: "answer" })
    expect(bodies[1].body).toMatchObject({ msg_id: "m1", msg_type: 0, content: "answer" })
    expect(bodies[1].body.message_reference).toBeUndefined()
    expect(bodies[2]).toMatchObject({
      path: "/v2/users/u/files",
      body: { file_type: 1, file_data: "AQID", srv_send_msg: false },
    })
    expect(bodies[3].body).toEqual({ media: { file_info: "upload" }, msg_type: 7 })
    expect(bodies[4].body).toMatchObject({
      media: { file_info: "upload" },
      msg_type: 7,
      msg_id: "m1",
      msg_seq: bodies[1].body.msg_seq + 1,
    })
    await f.send("group:g", [h.at("u"), h.face("3")], "m4")
    expect(bodies[5].body).toEqual({
      msg_type: 0,
      content: "<@u><emoji:3>",
      message_reference: { message_id: "m4" },
    })
    expect(bodies[6]).toMatchObject({
      path: "/v2/groups/g/messages",
      body: { msg_id: "m4", content: "<@u><emoji:3>", message_reference: { message_id: "m4" } },
    })
    expect(() => f.send("c2c:blocked", [h.text("x")])).toThrow()
    for (const part of [
      h.audio("https://example.org/audio"),
      h.video("https://example.org/video"),
      h.file("https://example.org/file", "a.pdf"),
    ])
      await f.send("group:g", [part])
    expect(bodies.filter((x) => x.path.endsWith("/files")).map((x) => x.body.file_type)).toEqual([
      1, 3, 2, 4,
    ])
    await f.send("c2c:u", [h.sticker("0", undefined, "data:image/png;base64,AQID")])
    expect(bodies.filter((x) => x.path.endsWith("/files")).at(-1).body).toMatchObject({
      file_type: 1,
      file_data: "AQID",
    })
    expect(bodies.at(-1).body).toMatchObject({
      msg_type: 7,
      media: { file_info: "upload" },
      content: '<faceType=6,faceId="0",ext="eyJ0ZXh0IjoiIn0=">',
    })
    const stream = f.actions.get("stream")!
    const request = { channel: "c2c:u", msgId: "m1", text: "first" }
    const first = await stream(request)
    await stream({ ...request, text: "first + final", done: true })
    const [one, two] = bodies.slice(-2)
    expect(one.path).toBe("/v2/users/u/stream_messages")
    expect(one.body).toMatchObject({ input_state: 1, index: 0 })
    expect(two.body).toMatchObject({
      input_state: 10,
      index: 1,
      msg_seq: one.body.msg_seq,
      stream_msg_id: first.id,
    })
    await f.send("group:g", [h.custom("qbot:keyboard", { json: '{"id":"menu"}', content: "pick" })])
    expect(bodies.at(-1).body.keyboard).toEqual({ id: "menu" })
    await waitUntil(() => frames.some((f) => f.op === 1))
    await f.close()
    await waitUntil(() => disconnected)
    expect(f.logs).toContain("info QQ WebSocket 已连接")
    expect(f.logs).toContain("debug QQ 消息发送完成，共 2 段")
    expect(f.logs.filter((line) => line.includes("已通过过滤和去重"))).toHaveLength(4)
    expect(f.logs.join(" ")).not.toMatch(
      /12345|test-only|gateway-token|answer|hello|AQID|blocked|My Bot|正在重连/,
    )
  } finally {
    if (!f.ctx.signal.aborted) await f.close()
    server.stop(true)
  }
}, 12000)

test("Webhook validation, signature enforcement, deduplication and release of the port", async () => {
  const { ed25519Sign } = await import("@tencent-connect/qqbot-nodejs/protocol")
  const probe = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() })
  const port = probe.port!
  await probe.stop(true)
  const f = fixture({ transport: "Webhook", port })
  const url = "http://127.0.0.1:" + port + "/qbot"
  try {
    await adapter(f.ctx)
    const t = String(Math.floor(Date.now() / 1000))
    const send = (body: string, sign: boolean) =>
      fetch(url, {
        method: "POST",
        body,
        headers: sign
          ? {
              "X-Signature-Timestamp": t,
              "X-Signature-Ed25519": ed25519Sign(credentials.clientSecret, Buffer.from(t + body)),
            }
          : {},
      })
    const challenge = await send(
      JSON.stringify({ op: 13, d: { plain_token: "ping", event_ts: t } }),
      false,
    )
    expect(await challenge.json()).toMatchObject({
      plain_token: "ping",
      signature: ed25519Sign(credentials.clientSecret, Buffer.from(t + "ping")),
    })
    const packet = JSON.stringify({
      op: 0,
      t: "C2C_MESSAGE_CREATE",
      d: {
        id: "id-1",
        author: { user_openid: "friend" },
        content: "测试",
        timestamp: new Date().toISOString(),
      },
    })
    expect((await send(packet, false)).status).toBe(401)
    expect(f.received).toHaveLength(0)
    expect(await (await send(packet, true)).json()).toEqual({ op: 12, d: 0 })
    await send(packet, true)
    expect(f.received.map((m) => m.text)).toEqual(["测试"])
    expect(f.logs).toContain("info QQ Webhook 回调监听中")
    expect(f.logs).toContain("debug QQ Webhook 签名校验失败")
    expect(f.logs.filter((line) => line.includes("已通过过滤和去重"))).toHaveLength(1)
    expect(f.logs.join(" ")).not.toMatch(/id-1|friend|测试|ping|test-only/)
  } finally {
    await f.close()
  }
  const bound = Bun.serve({ hostname: "127.0.0.1", port, fetch: () => new Response() })
  await bound.stop(true)
})
