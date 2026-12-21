import {
  GatewayConnection,
  WebhookTransport,
  type EventTransportCallbacks,
  type PersistedSession,
  type WebhookServerAdapter,
} from "@tencent-connect/qqbot-nodejs/protocol"
import type { Context } from "../pi-bot/sdk"
import type { Api } from "./api"

function callbackServer(): WebhookServerAdapter {
  let server: ReturnType<typeof Bun.serve> | undefined
  return {
    async listen(port, path, handle) {
      server = Bun.serve({
        hostname: "127.0.0.1",
        port,
        maxRequestBodySize: 2 * 1024 * 1024,
        async fetch(req) {
          if (req.method !== "POST" || new URL(req.url).pathname !== path)
            return new Response(null, { status: 404 })
          try {
            const response = await handle({
              body: Buffer.from(await req.arrayBuffer()),
              headers: Object.fromEntries(req.headers),
            })
            return new Response(response.body, {
              status: response.status,
              headers: { "Content-Type": "application/json", ...response.headers },
            })
          } catch {
            return new Response(null, { status: 400 })
          }
        },
      })
    },
    close() {
      void server?.stop(true)
    },
  }
}

export type Hooks = EventTransportCallbacks & {
  disconnect: (code: number, retry: boolean) => void
  fatal: () => void
}
export async function connect(ctx: Context, api: Api, hooks: Hooks) {
  const {
    bot: accountId,
    appId,
    clientSecret,
    transport,
    port,
    guilds,
    sandbox,
  } = ctx.values as {
    bot: string
    appId: string
    clientSecret: string
    transport: string
    port: number
    guilds: boolean
    sandbox: boolean
  }
  const abortSignal = ctx.signal
  if (transport === "Webhook") {
    if (!Number.isInteger(port)) throw Error("回调端口必须为整数")
    const ready = Promise.withResolvers<void>()
    const listener = new WebhookTransport(
      {
        accountId,
        appId,
        appSecret: clientSecret,
        port,
        path: "/qbot",
        server: callbackServer(),
        abortSignal,
      },
      {
        ...hooks,
        onReady(data) {
          hooks.onReady?.(data)
          ready.resolve()
        },
      },
    )
    const run = listener.start().catch((err) => {
      ready.reject(err)
      hooks.fatal()
    })
    ctx.dispose(async () => {
      listener.stop()
      await run
    })
    await ready.promise
    return
  }
  const intents = (1 << 25) | (1 << 26) | (guilds ? (1 << 30) | (1 << 12) : 0)
  const key = ["gateway", accountId, appId, sandbox, intents].join(":")
  const ws = new GatewayConnection({
    ...hooks,
    account: { accountId, appId, clientSecret },
    abortSignal,
    intents,
    userAgent: "pi-bot-qbot/0.1.0",
    getAccessToken: () => api.token(),
    clearTokenCache: () => api.clear(),
    getGatewayUrl: () => api.gateway(),
    onDisconnected: (e) => hooks.disconnect(e.code, e.willReconnect),
    session: {
      load() {
        const snapshot = ctx.get<{ time: number; session: PersistedSession }>(key)
        return snapshot && Date.now() - snapshot.time < 300000 ? snapshot.session : null
      },
      save(session) {
        if (!abortSignal.aborted) ctx.set(key, { time: Date.now(), session })
      },
      clear() {
        if (!abortSignal.aborted) ctx.set(key, null)
      },
    },
  })
  const run = ws.start().catch(() => hooks.fatal())
  ctx.dispose(() => run)
}
