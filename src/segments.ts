import type { InboundMessage, InboundAttachment } from "@tencent-connect/qqbot-nodejs/protocol"
import {
  h,
  isMedia,
  mediaLimit,
  mediaSource,
  type MediaSegment,
  type StickerSegment,
  type Segment,
  type Incoming,
  type Outgoing,
} from "../pi-bot/sdk"

export type Peer = { scope: "group" | "c2c" | "channel" | "dm"; id: string }
export function peer(channel: string): Peer {
  const match = /^(group|c2c|channel|dm):([A-Za-z0-9_-]{1,128})$/.exec(channel)
  if (!match) throw Error("无效的 QQ 会话地址")
  return { scope: match[1] as Peer["scope"], id: match[2]! }
}
export const list = (value: unknown) =>
  new Set(
    String(value ?? "")
      .split(/[,，\s]+/)
      .filter(Boolean),
  )
export function destination(m: InboundMessage) {
  const address =
    m.kind === "guild"
      ? "channel:" + m.channelId
      : m.kind === "dm"
        ? "dm:" + m.guildId
        : m.kind === "group"
          ? "group:" + m.groupOpenid
          : "c2c:" + m.author.id
  if (
    !/^[A-Za-z0-9_-]{1,128}$/.test(m.author.id) ||
    !m.author.id ||
    address.endsWith(":undefined") ||
    address.endsWith(":null")
  )
    throw Error("QQ 消息缺少来源")
  peer(address)
  return address
}
const cdn =
  /^(?:[a-z0-9-]+\.)?(?:multimedia\.nt\.qq\.com(?:\.cn)?|grouppro\.grouppro\.qq\.com|qpic\.cn|qlogo\.cn|qfile\.qq\.com)$/i
function trusted(u: URL) {
  return u.protocol === "https:" && !u.port && !u.username && !u.password && cdn.test(u.hostname)
}
function safeUrl(value: unknown) {
  if (typeof value !== "string" || !value) return
  try {
    const u = new URL(value.startsWith("//") ? "https:" + value : value)
    if (u.protocol === "http:" && cdn.test(u.hostname)) u.protocol = "https:"
    if (u.protocol === "https:") return mediaSource(u.href, "file")
  } catch {}
}
function attachment(a: InboundAttachment, inline: boolean): Segment {
  const wav = safeUrl(a.voice_wav_url)
  const src = wav || safeUrl(a.url)
  if (!src) return h.text("[无法读取的 QQ 附件]")
  const mime = wav
    ? "audio/wav"
    : String(a.content_type || "")
        .split(";")[0]!
        .toLowerCase()
  const type =
    wav || /^(audio|voice)/.test(mime)
      ? "audio"
      : mime.startsWith("image")
        ? "image"
        : mime.startsWith("video")
          ? "video"
          : "file"
  const name = wav
    ? "语音.wav"
    : typeof a.filename === "string"
      ? a.filename.replace(/[\x00-\x1f\x7f/\\]/g, "_").slice(0, 255) || undefined
      : undefined
  const ref = inline && trusted(new URL(src)) ? "qq-cdn" : undefined
  const size =
    !wav && typeof a.size === "number" && Number.isSafeInteger(a.size) && a.size >= 0
      ? a.size
      : undefined
  return {
    type,
    src,
    ref,
    name,
    size,
    options: ref && /^[a-z]+\/[a-z0-9.+_-]{1,100}$/.test(mime) ? { mime } : undefined,
  }
}
export async function readMedia(part: MediaSegment, signal: AbortSignal) {
  const src = mediaSource(part.src, part.type)
  if (part.ref !== "qq-cdn" || src.startsWith("data:") || !trusted(new URL(src))) return src
  if ((part.size ?? 0) > mediaLimit) throw Error("QQ 附件超过 8 MiB")
  const res = await fetch(src, {
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(25000)]),
  })
  if (!res.ok || !res.body || Number(res.headers.get("content-length")) > mediaLimit) {
    await res.body?.cancel()
    throw Error("QQ 附件无法读取或超过 8 MiB")
  }
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const chunk of res.body) {
    size += chunk.length
    if (size > mediaLimit) throw Error("QQ 附件超过 8 MiB")
    chunks.push(chunk)
  }
  const declared = res.headers.get("content-type")?.toLowerCase().split(";")[0]
  const mime =
    part.options?.mime ||
    (declared && declared !== "application/octet-stream" ? declared : undefined) ||
    (part.type === "file" ? "application/octet-stream" : undefined)
  return mediaSource(
    "data:" + mime + ";base64," + Buffer.concat(chunks).toString("base64"),
    part.type,
  )
}

const stickerId = /^[\w.-]{1,128}$/
function stickerName(ext?: string) {
  if (!ext || ext.length > 65536) return
  try {
    const { text } = JSON.parse(Buffer.from(ext, "base64").toString("utf8"))
    if (typeof text !== "string" || /[\x00-\x1f\x7f]/.test(text)) return
    const name = text.replace(/^\[(.*)\]$/, "$1").trim()
    if (name && name.length <= 255) return name
  } catch {}
}

function parseText(m: InboundMessage, inline: boolean, own?: string) {
  const files = (m.attachments ?? []).map((raw) => ({ raw, part: attachment(raw, inline) }))
  const parts: Segment[] = []
  const text = (m.content ?? "").trim()
  const mentions = m.mentions ?? []
  let start = 0
  for (const match of text.matchAll(
    /<@!?([a-zA-Z0-9_-]{1,128})>|<(?:emoji|face):(\d{1,10})>|<faceType=6,faceId="([^"]*)"(?:,ext="([^"]*)")?>|@everyone\b/g,
  )) {
    const before = text.slice(start, match.index)
    if (before) parts.push(h.text(before))
    start = match.index + match[0].length
    const id = match[1]
    if (id) {
      const who = mentions.find((v) => [v.member_openid, v.id, v.user_openid].includes(id))
      if (who?.is_you || id === own) {
        if (!parts.length) while (text[start] === " ") start++
        continue
      }
      parts.push(h.at(id, who?.nickname || who?.username))
    } else if (match[2]) parts.push(h.face(match[2]))
    else if (match[3] !== undefined) {
      const name = stickerName(match[4])
      const id = stickerId.test(match[3]) ? match[3] : undefined
      // QQ puts the marker in content and the actual pixels in a separate attachment.
      // Prefer an explicit match, otherwise pair unmarked images in message order.
      let index = files.findIndex(
        ({ raw, part }) =>
          part.type === "image" &&
          String(raw.faceType ?? raw.face_type) === "6" &&
          ((raw.faceId ?? raw.face_id) === undefined || String(raw.faceId ?? raw.face_id) === id),
      )
      if (index < 0)
        index = files.findIndex(
          ({ raw, part }) =>
            part.type === "image" && raw.faceType === undefined && raw.face_type === undefined,
        )
      const image = index < 0 ? undefined : files.splice(index, 1)[0]?.part
      if (image?.type === "image") parts.push({ ...image, type: "sticker", id, name })
      else if (id) parts.push(h.sticker(id, name))
      else parts.push(h.text(name ? "[贴纸 " + name + "]" : "[贴纸]"))
    } else parts.push(h.at("all"))
  }
  if (start < text.length) parts.push(h.text(text.slice(start)))
  for (const { raw, part } of files) {
    if (part.type === "image" && String(raw.faceType ?? raw.face_type) === "6") {
      const id = String(raw.faceId ?? raw.face_id ?? "")
      parts.push({ ...part, type: "sticker", id: stickerId.test(id) ? id : undefined })
    } else parts.push(part)
  }
  return parts
}

// QQ may omit the mention marker from content, including on an otherwise empty @ event.
function pureGroupMention(m: InboundMessage, own?: string, appId?: string) {
  if (m.kind !== "group" || m.attachments?.length) return
  const text = (m.content ?? "").trim()
  const marker = /^<@!?([a-zA-Z0-9_-]{1,128})>$/.exec(text)?.[1]
  if (text && !marker) return
  const self = m.mentions?.find((v) => v.is_you)
  if (marker) {
    if (
      marker !== own &&
      marker !== appId &&
      ![self?.member_openid, self?.id, self?.user_openid].includes(marker)
    )
      return
  } else if (!self && m.rawEventType !== "GROUP_AT_MESSAGE_CREATE") return
  const id = marker || self?.member_openid || self?.id || self?.user_openid || own || appId
  if (id) return h.at(id, self?.nickname || self?.username || "机器人")
}

export function incoming(
  m: InboundMessage,
  inline: boolean,
  own?: string,
  reference?: string,
  group?: { appId: string; onlyAt: boolean },
): Omit<Incoming, "bot"> | undefined {
  if (!m.messageId || m.author.isBot || m.author.id === own || m.raw.author.bot === true) return
  const channel = destination(m)
  const mention = pureGroupMention(m, own, group?.appId)
  if (
    m.kind === "group" &&
    group?.onlyAt &&
    !mention &&
    m.rawEventType !== "GROUP_AT_MESSAGE_CREATE" &&
    !m.mentions?.some((u) => u.is_you)
  )
    return
  const parts = mention ? [mention] : parseText(m, inline, own)
  if (!parts.length) return
  const quote = (m.raw.message_reference as { message_id?: unknown } | undefined)?.message_id
  return {
    id: m.messageId,
    channel,
    author: m.author.id,
    authorName: m.author.name,
    quote: typeof quote === "string" ? quote : (reference ?? m.refMsgIdx),
    raw: m.raw,
    ...h.message(parts),
  }
}

export function stickerTag(part: StickerSegment) {
  const ext =
    part.name || part.src
      ? Buffer.from(JSON.stringify({ text: part.name ? "[" + part.name + "]" : "" })).toString(
          "base64",
        )
      : ""
  return '<faceType=6,faceId="' + (part.id ?? "") + '",ext="' + ext + '">'
}

type TextPart =
  { content: string; markdown?: boolean; keyboard?: object } | { ark: object } | { embed: object }
export type Fragment = TextPart | MediaSegment
export function fragments(message: Outgoing, target: Peer) {
  const parts = message.segments ? h.message(message.segments).segments : [h.text(message.text)]
  const out: Fragment[] = []
  const limit = 1900
  let text = ""
  function flush() {
    if (!text.trim()) {
      text = ""
      return
    }
    const chars = Array.from(text)
    for (let i = 0; i < chars.length; i += limit)
      out.push({ content: chars.slice(i, i + limit).join("") })
    text = ""
  }
  const guild = target.scope === "channel" || target.scope === "dm"
  for (const part of parts) {
    if (part.type === "text") text += part.text
    else if (part.type === "at") {
      if (!/^[\w-]{1,128}$/.test(part.id)) throw Error("无效的 QQ 提及")
      text += part.id === "all" ? "@everyone" : "<@" + part.id + ">"
    } else if (part.type === "face") {
      if (!/^\d{1,10}$/.test(part.id)) throw Error("QQ 表情需要数字编号")
      text += "<emoji:" + part.id + ">"
    } else if (part.type === "sticker") {
      if (part.id && !stickerId.test(part.id)) throw Error("无效的 QQ 贴纸 ID")
      if (part.src) {
        if (guild && !part.src.startsWith("https:")) throw Error("频道仅支持 HTTPS 图片和文本")
        flush()
        out.push(part)
        continue
      }
      if (part.ref || !part.id) throw Error("请提供贴纸图片或 ID")
      const tag = stickerTag(part)
      // Keep the tag intact when splitting long text into QQ messages.
      if ((Array.from(text).length % limit) + tag.length > limit) flush()
      text += tag
    } else if (isMedia(part)) {
      if (!part.src) throw Error("QQ 发送附件需要 HTTPS 地址或内嵌数据")
      if (guild && (part.type !== "image" || !part.src.startsWith("https:")))
        throw Error("频道仅支持 HTTPS 图片和文本")
      flush()
      out.push(part)
    } else if (part.type === "custom") {
      flush()
      if (guild) throw Error("频道不支持此扩展段")
      if (part.kind === "qbot:markdown" && part.data.content?.trim())
        out.push({ content: part.data.content, markdown: true })
      else if (
        part.kind === "qbot:ark" ||
        part.kind === "qbot:embed" ||
        part.kind === "qbot:keyboard"
      ) {
        const value = JSON.parse(part.data.json ?? "null")
        if (!value || typeof value !== "object" || Array.isArray(value))
          throw Error("卡片需要 JSON 对象")
        if (part.kind === "qbot:keyboard") {
          if (!part.data.content?.trim()) throw Error("按钮消息需要正文")
          out.push({ content: part.data.content, keyboard: value })
        } else out.push(part.kind === "qbot:ark" ? { ark: value } : { embed: value })
      } else throw Error("不支持的 QQ 消息段：" + part.kind)
    }
  }
  flush()
  if (!out.length) throw Error("不能发送空消息")
  return out
}
