import type { Plugin } from "../pi-bot/sdk"
import { mount } from "./ui"
declare function qbotServer(): typeof import("./server")
export default { setup: (ctx) => qbotServer().setup(ctx), mount } satisfies Plugin
