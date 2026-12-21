// Optional test against the sibling Pi Bot host. No QQ account or network access needed.
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import assert from "node:assert/strict"
import { registerLogin } from "../src/login"
import { adapter } from "../src/adapter"
import type { Context } from "../pi-bot/sdk"
import type { QrConnectCallbacks } from "@tencent-connect/qqbot-connector"
const { Runtime } = await import(resolve(process.env.PI_BOT_ROOT ?? "../pi-bot", "src/runtime.ts"))
const manifest = await Bun.file("manifest.json").json()
const root = mkdtempSync(join(tmpdir(), "qbot-smoke-"))
const probe = Bun.serve({ port: 0, hostname: "127.0.0.1", fetch: () => new Response() })
const port = probe.port
await probe.stop(true)
let callbacks!: QrConnectCallbacks
const host = new Runtime(root, [
  {
    manifest,
    enabled: true,
    plugin: {
      async setup(ctx: Context) {
        registerLogin(ctx, (c) => {
          callbacks = c
          return () => {}
        })
        await adapter(ctx)
      },
    },
  },
])
try {
  await host.start()
  const id = manifest.id
  await host.settings.update(id, { transport: "Webhook", port, rooms: "c2c:user" })
  const client = host.client("test", new AbortController().signal)
  await client.call(id, "login")
  const secret = "test-credential"
  callbacks.onSuccess([{ appId: "12345", appSecret: secret }])
  for (let i = 0; i < 200 && !host.plugins.list()[0].bots.length; i++) await Bun.sleep(10)
  const snap = host.settings.get(id)
  assert.equal(snap.values.appId, "12345")
  assert.equal(snap.values.rooms, "c2c:user")
  assert.ok(snap.values.clientSecret.$keep)
  assert.ok(!JSON.stringify(await client.state()).includes(secret))
  assert.deepEqual(host.plugins.list()[0].bots, ["qbot"])
  assert.equal((await client.call(id, "login-status")).appId, "12345")
  await host.plugins.reload(id)
  assert.deepEqual(host.plugins.list()[0].bots, ["qbot"])
  await host.plugins.disable(id)
  console.log("QR callback → settings → adapter hot load, secrets, reload and unload OK")
} finally {
  await host.close()
  rmSync(root, { recursive: true, force: true })
}
