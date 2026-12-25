/** Pure helpers for agent chats; everything here is testable without a window. */

import { changedFiles } from '@shared/agent'
import { messageContent } from '@shared/attachments'
import type {
  AgentHistoryEntry,
  AgentItem,
  AgentStep,
  AgentWork,
  AssistantMessage,
  ChatMessage,
  UserMessage,
} from '@shared/types'

export const NO_WORK: AgentWork = { items: [], leaf: null, changedFiles: 0 }

/** A message as the agent gets it: its text, documents included, and its pictures. */
export function splitContent(
  message: UserMessage,
  images: boolean,
): { text: string; images: string[] } {
  const content = messageContent(message, images)
  if (typeof content === 'string') return { text: content, images: [] }
  return {
    text: content.flatMap((part) => (part.type === 'text' ? [part.text] : [])).join('\n\n'),
    images: content.flatMap((part) => (part.type === 'image_url' ? [part.image_url.url] : [])),
  }
}

/**
 * The conversation so far, for the agent's own record of it. The record has
 * every step; the text here stands in for a reply it does not know.
 */
export function agentHistory(messages: ChatMessage[]): AgentHistoryEntry[] {
  return messages.flatMap((message): AgentHistoryEntry[] => {
    if (message.role === 'user') {
      return [{ role: 'user', content: splitContent(message, false).text }]
    }
    if (message.greeting) return []
    const said = (message.agent?.items ?? []).flatMap((item) =>
      item.kind === 'text' ? [item.text] : [],
    )
    const content = [...said, message.content].filter((text) => text.trim()).join('\n\n')
    const leaf = message.agent?.leaf
    if (!content && !leaf) return []
    return [
      {
        role: 'assistant',
        content,
        ...(leaf ? { leaf } : {}),
        ...(message.agent?.undone ? { undone: true } : {}),
        ...(message.agent?.left ? { left: message.agent.left } : {}),
      },
    ]
  })
}

/** A reply with the steps from `from` on replaced by newer ones. */
export function withItems(
  message: AssistantMessage,
  { from, items, settled }: { from: number; items: AgentItem[]; settled?: true },
): AssistantMessage {
  const work = message.agent ?? NO_WORK
  const next = [...work.items.slice(0, from), ...items]
  return {
    ...message,
    // What was streamed is among the items now, and the next part starts empty.
    ...(settled ? { content: '', reasoning: '', reasoningSeconds: null } : {}),
    agent: { ...work, items: next, changedFiles: changedFiles(next).length },
  }
}

/** Whether a reply left changes that nobody has tried to undo. */
export function hasOpenChanges(message: ChatMessage): boolean {
  if (message.role !== 'assistant' || !message.agent) return false
  const { changedFiles, undone, left } = message.agent
  return changedFiles > 0 && !undone && !left
}

/** A step something is still to come of. */
export const isOpen = (item: AgentItem | undefined): item is AgentStep =>
  item?.kind === 'step' &&
  (item.status === 'preparing' || item.status === 'asking' || item.status === 'running')

/** What an agent did, once its reply has ended: however it ended, nothing goes on in it. */
export function endedWork(work: AgentWork): AgentWork {
  if (!work.items.some(isOpen)) return work
  return {
    ...work,
    items: work.items.map((item) => (isOpen(item) ? { ...item, status: 'stopped' } : item)),
  }
}

/** Steps after which files may be different. */
const CHANGES = new Set<AgentStep['step']>(['write', 'edit', 'move', 'delete', 'command'])

/** Whether something may have changed that cannot be undone. */
export function mayHaveMissed({ items, partial }: AgentWork): boolean {
  return partial === true && items.some((item) => item.kind === 'step' && CHANGES.has(item.step))
}

/** Splits a command as a terminal would: at spaces, except inside quotes. */
export function splitCommand(line: string): string[] {
  const parts: string[] = []
  let part: string | null = null
  let quote = ''
  for (const char of line.trim()) {
    if (quote) {
      if (char === quote) quote = ''
      else part += char
    } else if (char === '"' || char === "'") {
      quote = char
      part ??= ''
    } else if (/\s/.test(char)) {
      if (part !== null) parts.push(part)
      part = null
    } else {
      part = (part ?? '') + char
    }
  }
  if (part !== null) parts.push(part)
  return parts
}
