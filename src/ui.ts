import type { Plugin } from "../pi-bot/sdk"

type Status = {
  appId: string
  id?: string
  phase?: "loading" | "waiting" | "saving" | "failed"
  image?: string
  error?: string
}
export const mount: NonNullable<Plugin["mount"]> = (root, _, api) => {
  const panel = document.createElement("section")
  panel.style.cssText =
    "display:flex;align-items:center;flex-wrap:wrap;gap:16px;padding:14px;border:1px solid var(--line);border-radius:12px;margin:10px 0 16px;background:var(--soft)"
  const image = document.createElement("img")
  image.width = image.height = 172
  image.style.cssText = "border-radius:8px;max-width:100%;height:auto"
  image.alt = "用手机 QQ 扫码绑定机器人"
  image.hidden = true
  const details = document.createElement("div")
  details.style.cssText = "flex:1 1 155px;min-width:0"
  const title = document.createElement("strong")
  title.textContent = "QQ 扫码登录"
  const status = document.createElement("p")
  status.style.cssText = "font-size:13px;line-height:1.65;margin:6px 0 10px;overflow-wrap:anywhere"
  status.setAttribute("role", "status")
  const button = document.createElement("button")
  button.type = "button"
  button.className = "primary"
  button.textContent = "扫码登录"
  const cancel = document.createElement("button")
  cancel.type = "button"
  cancel.textContent = "取消"
  cancel.hidden = true
  details.append(title, status, button, cancel)
  panel.append(image, details)
  root.append(panel)
  let disposed = false,
    version = 0,
    id: string | undefined,
    timer: ReturnType<typeof setTimeout> | undefined,
    errors = 0
  function hide() {
    image.hidden = true
    image.removeAttribute("src")
    cancel.hidden = true
  }
  function clear() {
    clearTimeout(timer)
    version++
    if (id) void api.call("cancel-login", { id }).catch(() => {})
    id = undefined
    hide()
  }
  function ready(appId: string) {
    hide()
    id = undefined
    status.textContent = appId
      ? "已绑定 AppID " + appId + "。可在消息中心查看在线状态。"
      : "可扫码绑定，也可手动填写下方凭据。"
    button.textContent = appId ? "重新扫码" : "扫码登录"
    button.disabled = false
  }
  async function poll(n: number, begin = false) {
    if (disposed || n !== version) return
    try {
      const data = await api.call<Status>(begin ? "login" : "login-status")
      if (disposed || n !== version) {
        if (begin && data.id && data.id !== id)
          void api.call("cancel-login", { id: data.id }).catch(() => {})
        return
      }
      errors = 0
      if (!data.id) {
        ready(data.appId)
        return
      }
      id = data.id
      button.disabled = data.phase === "saving"
      button.textContent = "刷新二维码"
      cancel.hidden = button.disabled
      if (data.phase === "failed") {
        hide()
        status.textContent = data.error || "扫码未完成，请重试"
        return
      }
      if (data.image) {
        if (image.getAttribute("src") !== data.image) image.src = data.image
        image.hidden = false
      } else image.hidden = true
      status.textContent =
        data.phase === "saving"
          ? "已授权，正在保存…"
          : data.image
            ? "打开手机 QQ 扫一扫，选择机器人并确认。授权后自动保存凭据，二维码过期会自动更新。"
            : "正在获取二维码…"
    } catch {
      if (disposed || n !== version) return
      if (++errors >= 5 || begin) {
        hide()
        button.disabled = false
        button.textContent = "重新获取"
        status.textContent = "连接暂时不可用，请重新打开设置或重试。"
        return
      }
    }
    timer = setTimeout(() => poll(n), 1100)
  }
  async function begin() {
    const old = id
    id = undefined
    const n = ++version
    clearTimeout(timer)
    hide()
    button.disabled = true
    status.textContent = "正在获取二维码…"
    if (old) await api.call("cancel-login", { id: old }).catch(() => {})
    await poll(n, true)
  }
  let appId = String(api.settings?.get("appId") || "")
  button.onclick = () => void begin()
  cancel.onclick = () => {
    clear()
    ready(appId)
  }
  button.disabled = true
  status.textContent = "正在检查绑定状态…"
  void api
    .call<Status>("login-status")
    .then((data) => {
      if (disposed || version) return
      appId = data.appId
      if (appId && !data.id) ready(appId)
      else void begin()
    })
    .catch(() => {
      if (!disposed) ready(appId)
    })
  return () => {
    disposed = true
    clear()
  }
}
