import { streams } from "./stream"
import {
  interactionPath,
  type InboundMessage,
  type InteractionEvent,
} from "@tencent-connect/qqbot-nodejs/protocol"
import type { BotContact, Context, Member, BotStatus } from "../pi-bot/sdk"
import { Api, endpoints, platformParams } from "./api"
import { Delivery, path } from "./outbound"
import { connect } from "./transport"
import { incoming, peer, list, destination, readMedia } from "./segments"

export async function adapter(ctx: Context, urls = endpoints(ctx.values.sandbox === true)) {
  const { bot, appId, clientSecret } = ctx.config
  const { platform, markdown, onlyAt, guilds, inlineMedia } = ctx.values
  if (!bot || !/^[a-z][a-z0-9_-]{0,63}$/.test(bot)) throw Error("无效的 Bot ID")
  if (!appId && !clientSecret) {
    ctx.log?.info("QQ 机器人等待扫码登录或配置凭据")
    return
  }
  if (!appId || !/^\d{1,32}$/.test(appId) || !clientSecret || !/^[!-~]{1,256}$/.test(clientSecret))
    throw Error("请同时填写有效的 AppID 和 AppSecret，或全部留空后扫码")
  const groupOptions = { appId, onlyAt: !!onlyAt }
  const binding = ctx.get<string>("bound:" + bot)
  if (binding && binding !== appId) throw Error("更换 QQ 账号时请修改 Bot ID，避免混用历史消息")
  const rooms = list(ctx.values.rooms),
    users = list(ctx.values.users)
  for (const r of rooms) peer(r)
  const allow = (channel: string) => {
    const p = peer(channel)
    return (
      (guilds || p.scope === "c2c" || p.scope === "group") &&
      (!rooms.size || rooms.has(channel)) &&
      (p.scope !== "c2c" || !users.size || users.has(p.id))
    )
  }
  function check(channel: string) {
    if (!allow(channel)) throw Error("QQ 会话未获准访问")
  }
  const namespace = bot + ":" + appId + ":" + ctx.values.sandbox
  const api = new Api(appId, clientSecret, ctx.signal, urls)
  const delivery = new Delivery(api, markdown === true, ctx, "messages:" + namespace)
  let online = false,
    detail = "连接中",
    name = "QQ · " + appId,
    own = ctx.get<string>("own:" + namespace)
  const contacts = new Map<string, BotContact>(),
    members = new Map<string, Map<string, Member>>()
  const seen = ctx.get<BotContact[]>("contacts:" + namespace)
  for (const room of seen ?? []) if (allow(room.channel)) contacts.set(room.channel, room)
  function remember(channel: string, m: InboundMessage) {
    const kind = m.kind === "group" || m.kind === "guild" ? "group" : "private"
    const title = kind === "private" ? m.author.name || m.author.id : channel
    contacts.delete(channel)
    contacts.set(channel, { channel, kind, name: title })
    if (contacts.size > 256) {
      const first = contacts.keys().next().value!
      contacts.delete(first)
      members.delete(first)
    }
    ctx.set("contacts:" + namespace, Array.from(contacts.values()))
    const people = members.get(channel) ?? new Map<string, Member>()
    people.set(m.author.id, { id: m.author.id, name: m.author.name || m.author.id })
    if (people.size > 256) people.delete(people.keys().next().value!)
    members.set(channel, people)
  }
  const receive = ctx.bot(
    bot,
    (m, { signal }) => {
      check(m.channel)
      return delivery.send(m, signal)
    },
    {
      status: (): Omit<BotStatus, "contacts"> => ({
        online,
        name,
        detail,
        segments: ["text", "at", "face", "sticker", "image", "audio", "video", "file", "custom"],
        forms: [
          {
            kind: "qbot:markdown",
            name: "Markdown",
            fields: { content: { label: "正文", multiline: true, required: true } },
          },
          {
            kind: "qbot:keyboard",
            name: "按钮消息",
            fields: {
              content: { label: "正文", multiline: true, required: true },
              json: { label: "Keyboard JSON", multiline: true, required: true },
            },
          },
          ...["ark", "embed"].map((t) => ({
            kind: "qbot:" + t,
            name: t.toUpperCase(),
            fields: { json: { label: "卡片 JSON", multiline: true, required: true } },
          })),
        ],
      }),
      contacts: () => Array.from(contacts.values()).reverse(),
      members: ({ channel }) => {
        check(channel)
        return Array.from(members.get(channel)?.values() ?? [])
      },
      media: (part, { channel }, signal) => {
        check(channel)
        if (!inlineMedia && part.src) return part.src
        return readMedia(part, signal)
      },
    },
  )
  async function onMessage(m: InboundMessage) {
    if (ctx.signal.aborted) return
    try {
      const channel = destination(m)
      if (!allow(channel) || (users.size && !users.has(m.author.id))) return
      const event = incoming(
        m,
        !!inlineMedia,
        own,
        delivery.lookup(channel, m.refMsgIdx),
        groupOptions,
      )
      if (!event) return
      await delivery.receive(channel, m.messageId, m.timestamp, m.msgIdx, () => {
        ctx.log?.debug("QQ 入站消息已通过过滤和去重")
        remember(channel, m)
        return receive(event)
      })
    } catch {
      if (ctx.signal.aborted) return
      if (ctx.log) ctx.log.error("QQ 入站消息处理失败")
      else console.warn("QQ 入站消息处理失败")
    }
  }
  async function onInteraction(event: InteractionEvent, eventId: string) {
    if (ctx.signal.aborted) return
    const {
      group_openid: group,
      user_openid: user,
      channel_id: channel,
      group_member_openid: member,
    } = event
    const address = group
      ? "group:" + group
      : user
        ? "c2c:" + user
        : channel
          ? "channel:" + channel
          : ""
    if (
      !address ||
      !allow(address) ||
      (users.size && !users.has(member || user || event.data?.resolved?.user_id || ""))
    )
      return
    if ((event.type === 11 || event.type === 12) && /^[a-zA-Z0-9_-]+$/.test(event.id)) {
      await api.request({ method: "PUT", path: interactionPath(event.id), body: { code: 0 } })
    }
    await ctx.emit("qbot.interaction", { bot, channel: address, event, eventId })
  }
  if (platform) {
    const run = (body: unknown, signal: AbortSignal) => api.request(platformParams(body), signal)
    ctx.action("api", run)
    ctx.handle(
      "qbot.api",
      (v, { signal }) => run(v, signal),
      (v) => (v as { bot?: string })?.bot === bot,
    )
  }
  ctx.action("stream", streams(api, check))
  ctx.action("recall", async (body, signal) => {
    const { channel, id } = body as { channel: string; id: string }
    check(channel)
    if (typeof id !== "string" || !/^[-a-zA-Z0-9_=+.]{1,512}$/.test(id) || id.includes(".."))
      throw Error("无效的消息 ID")
    await api.request({ method: "DELETE", path: path(peer(channel)) + "/" + id }, signal)
    return { ok: true }
  })
  ctx.action("typing", async (body, signal) => {
    const { channel } = body as { channel: string }
    check(channel)
    const p = peer(channel)
    if (p.scope !== "c2c") throw Error("仅私聊支持输入状态")
    await api.request(
      {
        method: "POST",
        path: path(p),
        body: { msg_type: 6, input_notify: { input_type: 1, input_second: 30 }, msg_seq: 1 },
      },
      signal,
    )
    return { ok: true }
  })
  const transport = ctx.values.transport === "Webhook" ? "Webhook" : "WebSocket"
  ctx.log?.debug(`正在启动 QQ ${transport} 接入`)
  await connect(ctx, api, {
    onMessage,
    onInteraction,
    onRawEvent: async (type, data, eventId) => {
      if (!ctx.signal.aborted && platform)
        await ctx.emit("qbot.event", { bot, type, data, eventId })
    },
    onReady(data) {
      const user = (data as { user?: { id?: string; username?: string } })?.user
      if (user?.id) {
        own = user.id
        ctx.set("own:" + namespace, own)
      }
      if (user?.username) name = user.username
      online = true
      detail = transport === "Webhook" ? "回调监听中" : "已连接"
      ctx.log?.info(`QQ ${transport} ${detail}`)
    },
    onResumed() {
      online = true
      detail = "已恢复连接"
      ctx.log?.info("QQ 网关会话已恢复")
    },
    onError() {
      if (!online) detail = "连接失败，正在重试，请检查凭据和网络"
      if (!ctx.signal.aborted) ctx.log?.warn(online ? `QQ ${transport} 事件处理异常` : detail)
    },
    disconnect(code, retry) {
      online = false
      detail = "连接断开 " + code + (retry ? "，正在重连" : "")
      if (!ctx.signal.aborted) ctx.log?.warn("QQ 网关" + detail)
    },
    fatal() {
      online = false
      detail = "连接已终止，请检查权限后重载"
      if (!ctx.signal.aborted) ctx.log?.error(`QQ ${transport} ${detail}`)
    },
  })
  ctx.set("bound:" + bot, appId)
}
