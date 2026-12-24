// Run the published files outside the repository, without Bun or project dependencies in the host.
import assert from "node:assert/strict"
import { ed25519Sign } from "@tencent-connect/qqbot-nodejs/protocol"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

async function freePort() {
  const probe = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() })
  const port = probe.port!
  await probe.stop(true)
  return port
}

const host = resolve(process.env.PI_BOT_ROOT ?? "../pi-bot")
const { httpClient } = await import(join(host, "src/remote.ts"))
const manifest = await Bun.file("dist/manifest.json").json()
const files: Record<string, Uint8Array> = {}
for (const file of Object.keys(manifest.files)) files[file] = await Bun.file("dist/" + file).bytes()

const port = await freePort()
const key = crypto.randomUUID()
const client = httpClient("http://127.0.0.1:" + port + "/api/", key)
const root = await mkdtemp(join(tmpdir(), "qbot-nano-"))
const app = Bun.spawn(
  [join(host, "dist-nano/pi-bot"), "--port", String(port), "--data_path", "data"],
  {
    cwd: root,
    env: { PATH: root, HOME: root, NANOJS_EXTRACT_DIR: join(root, "cache"), PI_BOT_KEY: key },
    stdout: "pipe",
    stderr: "inherit",
  },
)
const timeout = setTimeout(() => app.kill(9), 20000)
try {
  const { done } = await app.stdout.getReader().read()
  assert.equal(done, false, "Pi Bot failed to start")
  const { id, token } = await client.plugins.develop(manifest.id)
  const result = await client.plugins.push(token, { manifest, files })
  assert.ok(result.running, result.error)
  await client.plugins.disable(id)
  await client.plugins.enable(id)
  assert.equal((await client.call(id, "login-status")).appId, "")
  const callbackPort = await freePort()
  await client.settings.update(id, {
    transport: "Webhook",
    port: callbackPort,
    appId: "12345",
    clientSecret: "test-credential",
  })
  await client.plugins.reload(id)
  assert.equal((await client.call(id, "login-status")).appId, "12345")
  const url = "http://127.0.0.1:" + callbackPort + "/qbot"
  const response = await fetch(url, {
    method: "POST",
    body: JSON.stringify({ op: 13, d: { plain_token: "ping", event_ts: "123" } }),
  })
  assert.equal(response.status, 200)
  assert.equal(((await response.json()) as { plain_token: string }).plain_token, "ping")
  // QQ can send an @ event without any text or mention metadata.
  const ext = Buffer.from(JSON.stringify({ text: "" })).toString("base64")
  const src = "https://multimedia.nt.qq.com.cn/test"
  for (const [room, content, summary, segment] of [
    ["mention-only", "", "@机器人", { type: "at", id: "12345", name: "机器人" }],
    [
      "sticker",
      '<faceType=6,faceId="0",ext="' + ext + '">',
      "[贴纸 0]",
      { type: "sticker", id: "0", src, ref: "qq-cdn", size: 33, options: { mime: "image/gif" } },
    ],
  ] as const) {
    const timestamp = String(Math.floor(Date.now() / 1000))
    const body = JSON.stringify({
      op: 0,
      t: "GROUP_AT_MESSAGE_CREATE",
      d: {
        id: room,
        group_openid: room,
        author: { member_openid: "member" },
        content,
        attachments:
          room === "sticker"
            ? [{ url: src, content_type: "image/gif", size: 33, filename: "test.gif" }]
            : [],
        timestamp: new Date().toISOString(),
      },
    })
    const ack = await fetch(url, {
      method: "POST",
      body,
      headers: {
        "X-Signature-Timestamp": timestamp,
        "X-Signature-Ed25519": ed25519Sign("test-credential", Buffer.from(timestamp + body)),
      },
    })
    assert.equal(ack.status, 200)
    const address = { bot: "qbot", channel: "group:" + room }
    for (let i = 0; i < 100; i++) {
      const rows = await client.call("bot-inbox", "messages", address)
      if (rows.length) {
        assert.equal(rows[0].id, room)
        assert.equal(rows[0].text, summary)
        assert.deepEqual(rows[0].segments, [segment])
        break
      }
      if (i === 99) throw Error(room + " missing from inbox")
      await Bun.sleep(10)
    }
  }
  const unsigned = await fetch(url, { method: "POST", body: '{"op":0}' })
  assert.equal(unsigned.status, 401)
  const oversized = await fetch(url, { method: "POST", body: "x".repeat(2 * 1024 * 1024 + 1) })
  assert.equal(oversized.status, 413)
  const { entries } = await client.call("webui", "logs", { limit: 100 })
  const logs = entries.filter((entry: { source: string }) => entry.source === id)
  assert.ok(logs.some((entry: { message: string }) => entry.message.includes("等待扫码登录")))
  assert.ok(logs.some((entry: { message: string }) => entry.message.includes("Webhook 回调监听中")))
  assert.doesNotMatch(JSON.stringify(logs), /test-credential|12345|member|qq-cdn/)
  await client.plugins.disable(id)
  console.log("NanoJS bundle startup, enable, settings, Webhook and reload OK")
} finally {
  app.kill()
  await app.exited
  clearTimeout(timeout)
  await rm(root, { recursive: true, force: true })
}
