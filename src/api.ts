import { gatewayPath } from "@tencent-connect/qqbot-nodejs/protocol"

export type RequestBody = {
  method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE"
  path: string
  query?: Record<string, string>
  body?: unknown
}
type Endpoint = { base: string; token: string }
export function endpoints(sandbox: boolean): Endpoint {
  return {
    base: sandbox ? "https://sandbox.api.sgroup.qq.com" : "https://api.sgroup.qq.com",
    token: "https://bots.qq.com",
  }
}
const agent = "pi-bot-qbot/0.3.0"

export class ApiError extends Error {
  constructor(
    readonly status: number,
    code?: number,
  ) {
    super("QQ API 请求失败，HTTP " + status + (code ? "，平台错误码 " + code : ""))
  }
}

// Only an authenticated request with a definite rejection can safely change delivery mode.
export class RequestRejected extends ApiError {}

async function call(
  url: string,
  method: string,
  body: unknown,
  signal: AbortSignal,
  token?: string,
) {
  signal.throwIfAborted()
  let res: Response
  try {
    res = await fetch(url, {
      method,
      signal,
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": agent,
        ...(token ? { Authorization: "QQBot " + token } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    signal.throwIfAborted()
    throw Error("无法连接 QQ 开放平台")
  }
  const rejected =
    !!token && res.status >= 400 && res.status < 500 && res.status !== 401 && res.status !== 408
  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    if (rejected) throw new RequestRejected(res.status)
    throw new ApiError(res.status)
  }
  const code = data?.code ?? data?.err_code
  const platformError = typeof code === "number" && code !== 0 ? code : undefined
  if (rejected || (token && res.ok && platformError !== undefined))
    throw new RequestRejected(res.status, platformError)
  if (!res.ok || platformError !== undefined) throw new ApiError(res.status, platformError)
  return data
}

function until<T>(promise: Promise<T>, signal: AbortSignal) {
  signal.throwIfAborted()
  return new Promise<T>((resolve, reject) => {
    const stop = () => reject(signal.reason)
    signal.addEventListener("abort", stop, { once: true })
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", stop))
  })
}

export function platformParams(input: unknown): RequestBody {
  if (!input || typeof input !== "object") throw Error("无效的 QQ API 参数")
  const { method, path, query, body } = input as RequestBody
  if (
    !["GET", "POST", "PUT", "PATCH", "DELETE"].includes(method) ||
    typeof path !== "string" ||
    path.length > 2048 ||
    !/^\/[a-zA-Z0-9_@.~:-]+(?:\/[a-zA-Z0-9_@.~:-]+)*$/.test(path) ||
    path.includes("..")
  )
    throw Error("无效的 QQ API 方法或路径")
  if (
    query !== undefined &&
    (!query ||
      typeof query !== "object" ||
      Array.isArray(query) ||
      Object.values(query).some((v) => typeof v !== "string"))
  )
    throw Error("查询参数应为字符串")
  if (
    body !== undefined &&
    (method === "GET" ||
      method === "DELETE" ||
      !body ||
      typeof body !== "object" ||
      Array.isArray(body))
  )
    throw Error("无效的请求体")
  return { method, path, query, body }
}

export class Api {
  private cached?: { token: string; until: number }
  private pending?: Promise<string>
  constructor(
    private appId: string,
    private secret: string,
    private owner: AbortSignal,
    private urls: Endpoint,
  ) {}
  clear() {
    this.cached = undefined
  }
  async token() {
    this.owner.throwIfAborted()
    if (this.cached && Date.now() < this.cached.until) return this.cached.token
    if (!this.pending)
      this.pending = this.issue().finally(() => {
        this.pending = undefined
      })
    return this.pending
  }
  private async issue() {
    const data = await call(
      this.urls.token + "/app/getAppAccessToken",
      "POST",
      { appId: this.appId, clientSecret: this.secret },
      AbortSignal.any([this.owner, AbortSignal.timeout(15000)]),
    )
    const ttl = Number(data?.expires_in ?? 7200)
    const token = data?.access_token
    if (typeof token !== "string" || !token || !Number.isFinite(ttl) || ttl <= 0)
      throw Error("QQ 鉴权失败，请核对 AppID 和 AppSecret")
    this.cached = { token, until: Date.now() + 1000 * (ttl - Math.min(120, ttl / 5)) }
    return token
  }
  async request<T>(params: RequestBody, caller = this.owner): Promise<T> {
    const { method, path, query, body } = platformParams(params)
    const url = this.urls.base + path + (query ? "?" + new URLSearchParams(query) : "")
    const signal = AbortSignal.any([
      this.owner,
      caller,
      AbortSignal.timeout(path.endsWith("/files") ? 90000 : 30000),
    ])
    for (let i = 0; ; i++) {
      const token = await until(this.token(), signal)
      try {
        return (await call(url, method, body, signal, token)) as T
      } catch (e) {
        if (i || !(e instanceof ApiError) || e.status !== 401) throw e
        if (this.cached?.token === token) this.clear()
      }
    }
  }
  async gateway() {
    const { url } = await this.request<{ url: string }>({ method: "GET", path: gatewayPath() })
    const u = new URL(url)
    if (
      u.username ||
      u.password ||
      !(
        u.protocol === "wss:" ||
        (u.protocol === "ws:" &&
          u.hostname === "127.0.0.1" &&
          this.urls.base.startsWith("http://127.0.0.1:"))
      )
    )
      throw Error("无效的 QQ 网关地址")
    return u.href
  }
}
