// dsh-auto-continue: reissues an interrupted task for every open session,
// not only the currently selected one, so a task interrupted in any project
// directory keeps going after its session has rehydrated.
//
// Standalone client plugin: injects the 'sessions' service from
// @deepseek-ai/dsh-client-runtime, attaches an AutoContinueController that
// watches every listed session, and re-prompts with a continuation message
// when a session sits open with an interrupted assistant turn.

import type { Context } from '@deepseek-ai/cordis'
import type { ISessions } from '@deepseek-ai/dsh-client-runtime/client'
import { AutoContinueController } from './auto-continue.ts'

export const name = 'auto-continue'
export const inject = ['sessions']

/**
 * Attach the auto-continue controller to the client context.
 * @param ctx - the plugin context.
 * @param sessions - the sessions service (injected).
 */
export function apply(ctx: Context, config: unknown, sessions: ISessions): void {
  new AutoContinueController(sessions).attach(ctx)
}
