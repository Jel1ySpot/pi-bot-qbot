import type { Context } from "../pi-bot/sdk"
import { registerLogin } from "./login"
import { adapter } from "./adapter"
export async function setup(ctx: Context) {
  registerLogin(ctx)
  await adapter(ctx)
}
