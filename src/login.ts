import { startQrConnect } from "@tencent-connect/qqbot-connector"
import QR from "qrcode"
import type { Context } from "../pi-bot/sdk"

type State = { phase: "loading" | "waiting" | "saving" | "failed"; image?: string; error?: string }
type Session = { id: string; state: State; stop: () => void; generation: number }

export function registerLogin(ctx: Context, start = startQrConnect) {
  let session: Session | undefined
  ctx.ui({ slot: "settings", id: "login", title: "QQ 扫码登录", position: "before" })
  function close() {
    const old = session
    session = undefined
    old?.stop()
  }
  ctx.dispose(close)
  const view = () => ({ appId: ctx.config.appId || "", ...session?.state, id: session?.id })
  ctx.action("login", () => {
    if (session && session.state.phase !== "failed") return view()
    close()
    const revision = ctx.settings.get(ctx.id).revision
    const ctl = new AbortController()
    let stop: (() => void) | undefined
    const s: Session = {
      id: crypto.randomUUID(),
      state: { phase: "loading" },
      generation: 0,
      stop() {
        clearTimeout(timer)
        ctl.abort()
        stop?.()
      },
    }
    session = s
    ctx.log?.info("已启动 QQ 扫码登录")
    const current = () => s === session && !ctx.signal.aborted && !ctl.signal.aborted
    const fail = (error: string) => {
      if (!current()) return
      ctx.log?.warn("QQ 扫码登录失败，" + error)
      s.state = { phase: "failed", error }
      s.stop()
    }
    const timer = setTimeout(() => fail("扫码已超时，请刷新二维码"), 5 * 60 * 1000)
    try {
      stop = start(
        {
          onQrDisplayed(url) {
            if (!current()) return
            const generation = ++s.generation
            QR.toDataURL(url, { width: 288, margin: 4, errorCorrectionLevel: "M" })
              .then((image) => {
                if (current() && generation === s.generation) s.state = { phase: "waiting", image }
              })
              .catch(() => fail("无法生成二维码"))
          },
          onQrExpired() {
            if (current()) {
              s.generation++
              ctx.log?.debug("QQ 登录二维码已过期，等待刷新")
              s.state = { phase: "loading" }
            }
          },
          onFailure() {
            fail("无法连接 QQ 扫码服务，请重试或手动填写凭据")
          },
          onSuccess(credentials) {
            if (!current() || s.state.phase === "saving") return
            const credential = credentials[0]
            if (credentials.length !== 1 || !credential?.appId || !credential.appSecret)
              return fail("请只选择一个 QQ 机器人")
            const appId = String(credential.appId)
            if (!/^\d{1,32}$/.test(appId) || !/^[!-~]{1,256}$/.test(credential.appSecret))
              return fail("QQ 返回的凭据格式无效")
            const bound = ctx.get<string>("bound:" + ctx.config.bot) || ctx.config.appId
            if (bound && bound !== appId) return fail("该 Bot ID 已绑定其他账号，请先更换 Bot ID")
            s.generation++
            ctx.log?.info("QQ 扫码授权通过，正在保存配置")
            s.state = { phase: "saving" }
            clearTimeout(timer)
            // Updating our settings replaces this scope. Never return a credential to the browser.
            void ctx.settings
              .update(ctx.id, { appId, clientSecret: credential.appSecret }, revision)
              .catch(() => fail("保存失败，请重新打开设置后再试"))
          },
        },
        { displayQrCodeToConsole: false, signal: ctl.signal },
      )
    } catch {
      fail("QQ 扫码服务启动失败，请重试")
    }
    return view()
  })
  ctx.action("login-status", () => view())
  ctx.action("cancel-login", (body) => {
    if (
      session &&
      session.id === (body as { id?: string })?.id &&
      session.state.phase !== "saving"
    ) {
      ctx.log?.debug("已关闭 QQ 扫码会话")
      close()
    }
    return { ok: true }
  })
}
