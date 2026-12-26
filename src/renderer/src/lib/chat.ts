/** Pure helpers for chats; everything here is testable without a window. */

import { messageContent } from '@shared/attachments'
import { summarizeChat } from '@shared/chat-summary'
import { t } from '@shared/i18n'
import type {
  AssistantMessage,
  Attachment,
  Chat,
  ChatMessage,
  ChatRequest,
  ChatSummary,
  UserMessage,
} from '@shared/types'

const TITLE_LENGTH = 60

/** A chat is named after its first message. */
export function titleFrom(text: string): string {
  const firstLine = text.trim().split('\n')[0]?.replace(/\s+/g, ' ') ?? ''
  if (firstLine.length <= TITLE_LENGTH) return firstLine || t('sidebar.untitledChat')
  return `${firstLine.slice(0, TITLE_LENGTH - 1).trimEnd()}…`
}

export function createChat(firstMessage: string, now: number): Chat {
  return {
    id: crypto.randomUUID(),
    title: titleFrom(firstMessage),
    createdAt: now,
    updatedAt: now,
    messages: [],
  }
}

export function createUserMessage(
  content: string,
  now: number,
  attachments: Attachment[] = [],
): UserMessage {
  return {
    id: crypto.randomUUID(),
    role: 'user',
    content,
    createdAt: now,
    ...(attachments.length > 0 ? { attachments } : {}),
  }
}

export function createAssistantMessage(now: number): AssistantMessage {
  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    content: '',
    reasoning: '',
    reasoningSeconds: null,
    status: 'streaming',
    finishReason: null,
    stats: null,
    error: null,
    createdAt: now,
  }
}

/**
 * The history a model is shown. Replies that produced no answer are left out,
 * and so is thinking: models are trained to see only their past answers. A
 * greeting is left out too: many chat templates refuse a conversation that
 * starts with the model. Attached files go with their messages; images only
 * to a model that reads them.
 */
export function toRequestMessages(
  messages: ChatMessage[],
  images: boolean,
  lane?: AssistantMessage['lane'],
): ChatRequest['messages'] {
  return messages
    .filter((message) =>
      message.role === 'user'
        ? true
        : !message.greeting && (!lane || message.lane === lane) && message.content.trim() !== '',
    )
    .map((message) =>
      message.role === 'user'
        ? { role: 'user', content: messageContent(message, images) }
        : { role: 'assistant', content: message.content },
    )
}

/** Tokens the conversation occupied after the latest reply the engine measured. */
export function tokensInContext(messages: ChatMessage[]): number | null {
  for (const message of messages.toReversed()) {
    if (message.role === 'assistant' && !message.greeting && message.stats?.promptTokens != null) {
      // An agent's replies add up many turns, which the last one had already read.
      if (message.agent) return message.stats.promptTokens
      return message.stats.promptTokens + message.stats.replyTokens
    }
  }
  return null
}

export function replaceMessage(chat: Chat, message: ChatMessage): Chat {
  return {
    ...chat,
    messages: chat.messages.map((other) => (other.id === message.id ? message : other)),
  }
}

/** Puts a chat first in the list, replacing its previous entry. */
export function upsertSummary(summaries: ChatSummary[], chat: Chat): ChatSummary[] {
  return [summarizeChat(chat), ...summaries.filter((summary) => summary.id !== chat.id)]
}

export interface ChatGroup {
  label: string
  chats: ChatSummary[]
}

const DAY_MS = 24 * 60 * 60 * 1000

/** Groups chats the way a sidebar reads best: Today, Yesterday, then by age. */
export function groupByDay(summaries: ChatSummary[], now: Date): ChatGroup[] {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const boundaries: [label: string, from: number][] = [
    [t('sidebar.groupToday'), startOfToday],
    [t('sidebar.groupYesterday'), startOfToday - DAY_MS],
    [t('sidebar.groupPrevious7Days'), startOfToday - 7 * DAY_MS],
    [t('sidebar.groupPrevious30Days'), startOfToday - 30 * DAY_MS],
    [t('sidebar.groupOlder'), Number.NEGATIVE_INFINITY],
  ]
  const groups = boundaries.map(([label]) => ({ label, chats: [] as ChatSummary[] }))
  for (const summary of summaries) {
    const index = boundaries.findIndex(([, from]) => summary.updatedAt >= from)
    groups[index]?.chats.push(summary)
  }
  return groups.filter((group) => group.chats.length > 0)
}
