import type { Plugin } from "../pi-bot/sdk"
import { mount } from "./ui"
declare function qbotServer(): Promise<typeof import("./server")>
export default {
  async setup(ctx) {
    const server = await qbotServer()
    await server.setup(ctx)
  },
  mount,
} satisfies Plugin
