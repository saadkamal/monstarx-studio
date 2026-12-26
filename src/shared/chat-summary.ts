import type { Chat, ChatSummary } from './types'

export function summarizeChat({ id, title, updatedAt, openRouter, agent }: Chat): ChatSummary {
  return {
    id,
    title,
    updatedAt,
    ...(openRouter ? { destination: openRouter.local ? 'comparison' : 'openrouter' } : {}),
    ...(agent ? { folder: agent.folder } : {}),
  }
}
