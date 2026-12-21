import {
  streamMessagePath,
  StreamInputMode,
  StreamInputState,
  StreamContentType,
  getNextMsgSeq,
  type MessageResponse,
  type StreamMessageRequest,
} from "@tencent-connect/qqbot-nodejs/protocol"
import { peer } from "./segments"
import type { Api } from "./api"

type Active = { seq: number; index: number; messageId?: string; expires: number; busy: boolean }
export function streams(api: Api, allow: (channel: string) => void) {
  const active = new Map<string, Active>()
  return async (input: unknown, signal: AbortSignal) => {
    if (!input || typeof input !== "object") throw Error("参数无效")
    const { channel, msgId, text, done } = input as {
      channel: string
      msgId: string
      text: string
      done?: boolean
    }
    if (
      typeof channel !== "string" ||
      typeof msgId !== "string" ||
      !msgId ||
      msgId.length > 1024 ||
      typeof text !== "string" ||
      !text.trim() ||
      text.length > 16000 ||
      (done !== undefined && typeof done !== "boolean")
    )
      throw Error("需要会话、原消息 ID 和完整文本")
    allow(channel)
    const target = peer(channel)
    if (target.scope !== "c2c") throw Error("流式消息仅支持 QQ 私聊")
    const key = JSON.stringify([channel, msgId])
    const now = Date.now()
    for (const [k, item] of active) if (!item.busy && now >= item.expires) active.delete(k)
    const current = active.get(key)
    if (current?.busy) throw Error("请等待上一帧完成")
    if (!current && active.size >= 128) throw Error("流式会话数量已达上限")
    const frame: Active = current ?? {
      seq: getNextMsgSeq(msgId),
      index: 0,
      expires: now + 600000,
      busy: false,
    }
    frame.busy = true
    active.set(key, frame)
    const body: StreamMessageRequest = {
      input_mode: StreamInputMode.REPLACE,
      input_state: done ? StreamInputState.DONE : StreamInputState.GENERATING,
      content_type: StreamContentType.MARKDOWN,
      content_raw: text,
      event_id: msgId,
      msg_id: msgId,
      msg_seq: frame.seq,
      index: frame.index++,
      stream_msg_id: frame.messageId,
    }
    try {
      const result = await api.request<MessageResponse>(
        { method: "POST", path: streamMessagePath(target.id), body },
        signal,
      )
      frame.messageId ??= result.id
      if (!frame.messageId) throw Error("QQ 未返回流式消息 ID")
      if (done) active.delete(key)
      return { id: frame.messageId, index: body.index }
    } finally {
      frame.busy = false
    }
  }
}
