import { AsyncLocalStorage } from "node:async_hooks"
import {
  channelMessagePath,
  dmMessagePath,
  mediaUploadPath,
  messagePath,
  MediaFileType,
  type MessageResponse,
  type UploadMediaResponse,
} from "@tencent-connect/qqbot-nodejs/protocol"
import type { Outgoing, MediaSegment, Context } from "../pi-bot/sdk"
import { ApiError, RequestRejected, type Api } from "./api"
import { fragments, peer, stickerTag, type Peer } from "./segments"

type Anchor = { channel: string; id: string; at: number; used: number; seq: number }
const types = {
  image: MediaFileType.IMAGE,
  sticker: MediaFileType.IMAGE,
  video: MediaFileType.VIDEO,
  audio: MediaFileType.VOICE,
  file: MediaFileType.FILE,
}
const key = (channel: string, id: string) => JSON.stringify([channel, id])
export function path(p: Peer) {
  return p.scope === "channel"
    ? channelMessagePath(p.id)
    : p.scope === "dm"
      ? dmMessagePath(p.id)
      : messagePath(p.scope, p.id)
}
function trim<T>(map: Map<string, T>, max: number) {
  while (map.size > max) map.delete(map.keys().next().value!)
}
export class Delivery {
  private current = new AsyncLocalStorage<Anchor>()
  private inbox = new Map<string, Anchor>()
  private latest = new Map<string, Anchor>()
  private pending = new Map<string, Promise<unknown>>()
  private refs = new Map<string, string>()
  constructor(
    private api: Api,
    private markdown: boolean,
    private ctx: Context,
    private namespace: string,
  ) {
    const state = ctx.get<Anchor[]>(namespace)
    for (const row of state ?? []) if (this.live(row)) this.track(row)
  }
  private live(row: Anchor) {
    return row.at > Date.now() - 3600000
  }
  private track(row: Anchor) {
    this.inbox.set(key(row.channel, row.id), row)
    this.latest.delete(row.channel)
    this.latest.set(row.channel, row)
    trim(this.inbox, 4096)
    trim(this.latest, 256)
  }
  private persist() {
    if (!this.ctx.signal.aborted) this.ctx.set(this.namespace, Array.from(this.latest.values()))
  }
  private link(channel: string, idx: string | undefined, id: string) {
    if (idx) this.refs.set(key(channel, idx), id)
    trim(this.refs, 2048)
  }
  lookup(channel: string, idx?: string) {
    return idx ? this.refs.get(key(channel, idx)) : undefined
  }
  async receive(
    channel: string,
    id: string,
    timestamp: string,
    idx: string | undefined,
    emit: () => Promise<void>,
  ) {
    if (this.inbox.has(key(channel, id))) {
      this.ctx.log?.debug("已忽略重复的 QQ 入站消息")
      return
    }
    const time = Date.parse(timestamp)
    const row: Anchor = {
      channel,
      id,
      at: Number.isFinite(time) ? Math.min(Date.now(), time) : Date.now(),
      used: 0,
      seq: Math.floor(Math.random() * 60000),
    }
    this.track(row)
    this.persist()
    this.link(channel, idx, id)
    return this.current.run(row, emit)
  }
  send(message: Outgoing, signal: AbortSignal) {
    const channel = message.channel
    const local = this.current.getStore()
    const anchor = message.quote
      ? this.inbox.get(key(channel, message.quote))
      : local?.channel === channel
        ? local
        : this.latest.get(channel)
    const previous = this.pending.get(channel)
    const task = (previous ?? Promise.resolve())
      .catch(() => {})
      .then(() => this.deliver(message, signal, anchor))
    this.pending.set(channel, task)
    return task.finally(() => {
      if (this.pending.get(channel) === task) this.pending.delete(channel)
    })
  }
  private async upload(p: Peer, part: MediaSegment, signal: AbortSignal) {
    if (p.scope !== "group" && p.scope !== "c2c") throw Error("不支持上传到频道")
    const src = part.src!
    const data = await this.api.request<UploadMediaResponse>(
      {
        method: "POST",
        path: mediaUploadPath(p.scope, p.id),
        body: {
          file_type: types[part.type],
          srv_send_msg: false,
          ...(src.startsWith("data:")
            ? { file_data: src.slice(src.indexOf(",") + 1) }
            : { url: src }),
          ...(part.type === "file"
            ? { file_name: (part.name || "attachment").replace(/[\\/:*?"<>|]/g, "_") }
            : {}),
        },
      },
      signal,
    )
    if (!data.file_info) throw Error("QQ 未返回文件标识")
    return data.file_info
  }
  private async sendPart(
    target: Peer,
    body: Record<string, unknown>,
    signal: AbortSignal,
    anchor?: Anchor,
  ) {
    const post = (payload: Record<string, unknown>) =>
      this.api.request<MessageResponse>(
        { method: "POST", path: path(target), body: payload },
        signal,
      )
    try {
      return await post(body)
    } catch (error) {
      signal.throwIfAborted()
      this.ctx.signal.throwIfAborted()
      if (!(error instanceof RequestRejected) || !anchor || !this.live(anchor) || anchor.used >= 4)
        throw error
      this.ctx.log?.debug("QQ 主动发送被拒，改用被动回复")
      const reply: Record<string, unknown> = { ...body, msg_id: anchor.id }
      if (target.scope === "group" || target.scope === "c2c") reply.msg_seq = ++anchor.seq
      anchor.used++
      this.persist()
      return post(reply)
    }
  }
  private async deliver(m: Outgoing, signal: AbortSignal, anchor?: Anchor) {
    signal.throwIfAborted()
    const p = peer(m.channel)
    const guild = p.scope === "channel" || p.scope === "dm"
    const parts = fragments(m, p)
    let first = ""
    for (const item of parts) {
      try {
        const quote = first ? undefined : m.quote
        const body: Record<string, unknown> = {}
        if ("type" in item) {
          if (item.type === "sticker") body.content = stickerTag(item)
          if (guild) body.image = item.src
          else {
            body.media = { file_info: await this.upload(p, item, signal) }
            body.msg_type = 7
          }
        } else if ("content" in item) {
          if (item.keyboard) body.keyboard = item.keyboard
          if (!guild && !quote && (item.markdown || this.markdown)) {
            body.markdown = { content: item.content }
            body.msg_type = 2
          } else {
            body.content = item.content
            if (!guild) body.msg_type = 0
          }
        } else if ("ark" in item) {
          body.ark = item.ark
          body.msg_type = 3
        } else {
          body.embed = item.embed
          body.msg_type = 4
        }
        if (quote) body.message_reference = { message_id: quote }
        const receipt = await this.sendPart(p, body, signal, anchor)
        if (!receipt.id) throw Error("QQ 未返回消息 ID")
        first ||= receipt.id
        this.link(m.channel, receipt.ext_info?.ref_idx, receipt.id)
      } catch (e) {
        if (!signal.aborted && !this.ctx.signal.aborted) {
          const detail = e instanceof ApiError ? "，HTTP " + e.status : ""
          this.ctx.log?.error(
            (first ? "QQ 消息部分发出，后续发送失败" : "QQ 消息发送失败") + detail,
          )
        }
        if (!first) throw e
        throw Error("部分消息已经发出，后续发送失败，请勿重复发送整条消息")
      }
    }
    this.ctx.log?.debug(`QQ 消息发送完成，共 ${parts.length} 段`)
    return { id: first }
  }
}
