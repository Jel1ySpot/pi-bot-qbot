import { once } from "node:events"
import { createServer, type Server } from "node:http"
import {
  GatewayConnection,
  WebhookTransport,
  type EventTransportCallbacks,
  type PersistedSession,
  type WebhookServerAdapter,
} from "@tencent-connect/qqbot-nodejs/protocol"
import type { Context } from "../pi-bot/sdk"
import type { Api } from "./api"

function callbackServer(ctx: Context): WebhookServerAdapter {
  let server: Server | undefined
  return {
    async listen(port, path, handle) {
      server = createServer(async (req, res) => {
        if (req.method !== "POST" || req.url?.split("?", 1)[0] !== path) {
          res.writeHead(404).end()
          return
        }
        try {
          const chunks: Buffer[] = []
          let size = 0
          for await (const chunk of req) {
            size += chunk.length
            if (size > 2 * 1024 * 1024) {
              ctx.log?.debug("已拒绝超过大小限制的 QQ Webhook 请求")
              res.writeHead(413).end()
              return
            }
            chunks.push(chunk)
          }
          const response = await handle({ body: Buffer.concat(chunks), headers: req.headers })
          if (response.status === 401) ctx.log?.debug("QQ Webhook 签名校验失败")
          res
            .writeHead(response.status, {
              "Content-Type": "application/json",
              ...response.headers,
            })
            .end(response.body)
        } catch {
          if (!ctx.signal.aborted) ctx.log?.warn("QQ Webhook 请求处理异常")
          res.writeHead(400).end()
        }
      })
      server.listen(port, "127.0.0.1")
      await once(server, "listening")
    },
    close() {
      server?.close()
      server?.closeAllConnections()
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
        server: callbackServer(ctx),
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
    userAgent: "pi-bot-qbot/0.3.0",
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
