import type { Chat, ChatSummary } from './types'

export function summarizeChat({ id, title, updatedAt, openRouter }: Chat): ChatSummary {
  if (!openRouter) return { id, title, updatedAt }
  return { id, title, updatedAt, destination: openRouter.local ? 'comparison' : 'openrouter' }
}
