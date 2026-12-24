# pi-bot-qbot

[Pi Bot](https://github.com/Jel1ySpot/pi-bot) 的腾讯 QQ 官方机器人适配器。使用 [腾讯官方网关 SDK](https://www.npmjs.com/package/@tencent-connect/qqbot-nodejs) 和 [扫码连接器](https://www.npmjs.com/package/@tencent-connect/qqbot-connector)，参考 [tencent-connect/openclaw-qqbot](https://github.com/tencent-connect/openclaw-qqbot) 的接入方式。运行时只需要内置 NanoJS 的 Pi Bot，Bun 用于开发和构建。

从 0.2.1 版起，插件使用 CommonJS 入口，请先将 Pi Bot 升级到 0.9.0 或更高版本。

## 连接机器人

1. 安装后**先启用插件**。可以把 AppID 和 AppSecret 都留空。未启用的插件不会执行登录代码。
2. 打开「插件 → QQ 官方机器人 → 设置」，也可以打开「设置 → QQ 官方机器人」。未绑定时会显示二维码。手机 QQ 扫码并选择机器人，确认后自动保存凭据、重新加载适配器。已绑定时点击「重新扫码」可以更新同一账号的凭据。
3. 也可以手动填写 AppID 和 AppSecret 后保存。请先保存白名单等其他修改，再扫码。如果换账号，需要清空两项凭据并换一个新的 Bot ID 后保存，避免旧会话被其他账号接管。
4. 在「消息中心」选择对应 Bot。用手机给机器人发私信，或在已授权的群里 @ 它。联系人列表根据已接收的会话生成，群成员列表来自当前运行期的发言者。实际可用的消息范围、主动发送权限、频率和媒体格式由 QQ 开放平台决定。

二维码由服务端本地编码，前端收到 PNG。扫码会话过期后自动换码，五分钟无人确认后结束。关闭配置页、取消或停用插件都会停止轮询。AppSecret 通过宿主的 secret 设置保存，浏览器配置快照只返回保留标记。Pi Bot 的数据库以明文保存配置，请保护数据目录。

## 事件接入

- **WebSocket** 是默认方式。SDK 管理心跳、断线重连、鉴权与会话恢复。仅在需要时开启频道事件。沙箱选项切换 QQ 平台 API 地址。
- **Webhook** 在 `127.0.0.1:6789/qbot` 接收 POST，可调整端口。请单独反向代理到公网 HTTPS，保留原始请求体和签名头。在开放平台配置回调 URL 和事件订阅。由官方 SDK 处理验证挑战、签名与 ACK。无需暴露 Pi Bot 管理接口。该模式下「回调监听中」只代表本机端口正常。
- 发送者白名单填写 OpenID，限制接收。会话白名单使用完整会话地址，限制接收与发送。多个值用换行或逗号分隔，留空不限制。默认群聊仅响应 @，关闭后仍需平台实际推送普通群消息。群内只 @ 机器人时，消息中心保留一个 `at` 段。带正文或附件时仍按原规则移除对机器人自身的提及。

| 会话 | 地址 |
| --- | --- |
| 私聊 | `c2c:<user_openid>` |
| 群聊 | `group:<group_openid>` |
| 频道 | `channel:<channel_id>` |
| 频道私信 | `dm:<guild_id>` |

## 消息与插件

收到的消息通过 `bot.message` 广播。消息携带 `text`、`segments` 和平台原始数据 `raw`。`msg.reply`、`bot.send` 和消息中心共用出站逻辑。每个片段先主动发送。QQ 明确拒绝时，若有可用的入站消息 ID，则改为被动回复一次。显式引用只使用指定的 ID，未引用时优先使用当前回调关联的消息，否则使用本会话最近收到的消息。每条入站消息一小时内最多尝试四次被动回复，主动发送不占用次数。超时、断线、服务端 5xx 或缺少发送回执时不自动重发，以免重复送达。`quote: true` 会额外请求显示引用。混合消息按顺序拆成多次平台请求，后续片段失败时请勿重发整条。

```ts
ctx.on("bot.message", async (msg, { signal }) => {
  // 请先限制来源，并确认允许把附件交给外部模型。
  if (msg.bot !== "qbot" || msg.channel !== "c2c:YOUR_OPENID") return
  const answer = await ctx.request("agent.run", {
    model: "remote/vision", input: msg, tools: [], skills: [],
  }, signal)
  await msg.reply(answer, { quote: true })
})
```

- 贴纸使用 `h.sticker("0", "挥手", src)`。收到 `<faceType=6,faceId="0",ext="…">` 时，在标签位置合入对应图片附件，保留 `src`、大小及按需读取引用。优先匹配显式标记的附件，否则按顺序取未标记的图片。`ext` 中的 `text` 只提供可选名称。发送时上传图片并附上标签，只有 ID 时只发标签。普通表情继续使用 `h.face`。实际显示取决于 QQ 接口对该标签的支持。
- 私聊、群聊支持文字、提及、表情、图片、语音、视频、文件。上传使用 HTTPS URL 或 Base64 Data URL，按平台权限发送。频道出站限文本和 HTTPS 图片。没有内置音频转码，接收语音优先采用平台提供的 WAV。
- 传入完整的 `msg` 后，Chat 和 Agent 会按需通过 `bot.media` 读取 QQ 媒体。服务端仅从指定 QQ HTTPS 媒体域名读取，拒绝重定向，受宿主单条 8 MiB 限制。关闭「按需读取 QQ 媒体」后保留远程链接，部分模型要求内嵌数据。
- 消息中心的扩展段支持 `qbot:markdown`（`content`）、`qbot:ark` 和 `qbot:embed`（`json` 字符串），以及 `qbot:keyboard`（`content` 与 `json`）。按钮交互广播 `qbot.interaction`，携带 `bot`、`channel`、`event` 和 `eventId`。
- 通过 `ctx.call("pi-bot-qbot", action, body)` 或 `client.call` 调用下列操作。`typing` 参数为 `{ channel }`，`recall` 参数为 `{ channel, id }`。私聊 `stream` 使用 `{ channel, msgId, text, done? }`。按顺序等待每次调用，传入累计完整 Markdown，最后一次传 `done: true`。流式帧直接走平台接口。

## 原生平台 API

「开放原生平台 API」默认关闭。启用后，受信任的插件和已登录的 Client 可使用账号权限调用平台接口，绕过消息白名单。该选项还会把其他网关事件以 `qbot.event` 广播。不要把此接口直接授予未经授权的聊天用户或模型。

```ts
const guilds = await ctx.request("qbot.api", {
  bot: "qbot", method: "GET", path: "/users/@me/guilds",
  query: { limit: "20" },
})
```

也可使用 `client.call("pi-bot-qbot", "api", { method, path, query, body })`。仅允许平台相对路径，域名和凭据由适配器管理。

## 运行日志

Pi Bot 0.11.0 及以上可在「运行日志」选择来源 `pi-bot-qbot`。默认记录扫码登录进度、WebSocket 或 Webhook 就绪、会话恢复、断连及消息处理失败。发送失败时可看到 HTTP 状态和是否已有部分发送成功。将最低记录等级设为 `debug` 可查看入站去重、主动发送转为被动回复、发送段数和 Webhook 请求校验结果。日志省略二维码、凭据、账号、会话标识、消息内容和平台原始响应。

## 开发与安装

在 WSL 中使用 Bun。开发时在 Pi Bot 插件页创建名为 `pi-bot-qbot` 的调试插件，把 `PI_BOT_URL` 和 `PI_BOT_TOKEN` 写入本仓库的 `.env.local`，然后运行 `bun run dev`。开发令牌只用于热同步插件，不是 AppSecret。

```sh
bun install --frozen-lockfile
bun test
bun run build
bun tests/host.ts
bun tests/nano.ts
```

最后两项使用相邻的 `../pi-bot` 或 `PI_BOT_ROOT` 指定的宿主。`host.ts` 测试模拟扫码和配置热重载。`nano.ts` 需要先在宿主仓库运行 `npm run build`，它在临时数据目录中启动独立宿主，上传 `dist/` 并验证空凭据启用、Webhook 和重载。

`dist/` 中有单文件 CommonJS 入口 `plugin.cjs`、资源目录和带 SHA-256 的清单。发布后可从 GitHub Raw 安装 `dist/manifest.json`。请一起发布资源目录。
