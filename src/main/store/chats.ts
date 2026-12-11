/**
 * Chats, one JSON file each in the app's data folder. Plain files keep the
 * history readable, easy to back up and free of native dependencies.
 */

import { mkdir, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { IMAGE_DATA_URL, MAX_ATTACHMENTS } from '@shared/attachments'
import type {
  AppError,
  AssistantMessage,
  Attachment,
  Chat,
  ChatMessage,
  ChatSummary,
  ReplyStats,
} from '@shared/types'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'

/** Ids become file names, so anything but letters, digits and hyphens is refused. */
const CHAT_ID = /^[A-Za-z0-9-]{1,64}$/
const MAX_TITLE_LENGTH = 200

export class ChatStore {
  private summaries: Map<string, ChatSummary> | null = null

  constructor(private readonly folder: string) {}

  /** Every chat, most recently changed first. */
  async list(): Promise<ChatSummary[]> {
    const summaries = await this.loadSummaries()
    return [...summaries.values()].sort((a, b) => b.updatedAt - a.updatedAt)
  }

  async get(id: string): Promise<Chat | null> {
    if (!CHAT_ID.test(id)) return null
    return normalizeChat(await readJsonFile(this.fileFor(id)))
  }

  async save(chat: Chat): Promise<void> {
    const valid = normalizeChat(chat)
    if (!valid) throw new Error('The chat could not be saved because it is malformed.')
    await writeJsonFile(this.fileFor(valid.id), valid)
    const summaries = await this.loadSummaries()
    summaries.set(valid.id, summarize(valid))
  }

  async delete(id: string): Promise<void> {
    if (!CHAT_ID.test(id)) return
    await rm(this.fileFor(id), { force: true })
    this.summaries?.delete(id)
  }

  private fileFor(id: string): string {
    return join(this.folder, `${id}.json`)
  }

  private async loadSummaries(): Promise<Map<string, ChatSummary>> {
    if (this.summaries) return this.summaries
    await mkdir(this.folder, { recursive: true })
    const summaries = new Map<string, ChatSummary>()
    for (const name of await readdir(this.folder)) {
      if (!name.endsWith('.json')) continue
      const chat = await this.get(name.slice(0, -'.json'.length))
      if (chat) summaries.set(chat.id, summarize(chat))
    }
    this.summaries = summaries
    return summaries
  }
}

function summarize(chat: Chat): ChatSummary {
  return { id: chat.id, title: chat.title, updatedAt: chat.updatedAt }
}

/** Rebuilds a chat from untrusted data; returns null when it is not a chat. */
export function normalizeChat(raw: unknown): Chat | null {
  const record = asRecord(raw)
  if (typeof record.id !== 'string' || !CHAT_ID.test(record.id)) return null
  if (!Array.isArray(record.messages)) return null
  const now = Date.now()
  return {
    id: record.id,
    title: (typeof record.title === 'string' ? record.title : '').slice(0, MAX_TITLE_LENGTH),
    createdAt: asNumber(record.createdAt) ?? now,
    updatedAt: asNumber(record.updatedAt) ?? now,
    messages: record.messages
      .map(normalizeMessage)
      .filter((message): message is ChatMessage => message !== null),
  }
}

function normalizeMessage(raw: unknown): ChatMessage | null {
  const record = asRecord(raw)
  if (typeof record.id !== 'string' || typeof record.content !== 'string') return null
  const base = {
    id: record.id,
    content: record.content,
    createdAt: asNumber(record.createdAt) ?? 0,
  }
  if (record.role === 'user') {
    const attachments = normalizeAttachments(record.attachments)
    return { ...base, role: 'user', ...(attachments.length > 0 ? { attachments } : {}) }
  }
  if (record.role !== 'assistant') return null

  const statuses: AssistantMessage['status'][] = ['complete', 'stopped', 'failed']
  return {
    ...base,
    role: 'assistant',
    reasoning: typeof record.reasoning === 'string' ? record.reasoning : '',
    reasoningSeconds: asNumber(record.reasoningSeconds),
    // A reply that was still streaming when it was saved was cut off by a quit.
    status: statuses.find((status) => status === record.status) ?? 'stopped',
    finishReason:
      record.finishReason === 'stop' || record.finishReason === 'length'
        ? record.finishReason
        : null,
    stats: normalizeStats(record.stats),
    error: normalizeError(record.error),
    ...(record.greeting === true ? { greeting: true } : {}),
  }
}

function normalizeAttachments(raw: unknown): Attachment[] {
  if (!Array.isArray(raw)) return []
  return raw
    .slice(0, MAX_ATTACHMENTS)
    .map(normalizeAttachment)
    .filter((attachment): attachment is Attachment => attachment !== null)
}

function normalizeAttachment(raw: unknown): Attachment | null {
  const record = asRecord(raw)
  if (typeof record.name !== 'string') return null
  const common = { name: record.name, sizeBytes: asNumber(record.sizeBytes) ?? 0 }
  if (record.kind === 'document' && typeof record.text === 'string') {
    return { ...common, kind: 'document', text: record.text }
  }
  if (
    record.kind === 'image' &&
    typeof record.dataUrl === 'string' &&
    IMAGE_DATA_URL.test(record.dataUrl)
  ) {
    return {
      ...common,
      kind: 'image',
      dataUrl: record.dataUrl,
      width: asNumber(record.width) ?? 0,
      height: asNumber(record.height) ?? 0,
    }
  }
  return null
}

function normalizeStats(raw: unknown): ReplyStats | null {
  const record = asRecord(raw)
  const replyTokens = asNumber(record.replyTokens)
  const secondsToFirstToken = asNumber(record.secondsToFirstToken)
  if (replyTokens === null || secondsToFirstToken === null) return null
  return {
    promptTokens: asNumber(record.promptTokens),
    cachedTokens: asNumber(record.cachedTokens) ?? 0,
    replyTokens,
    secondsToFirstToken,
    tokensPerSecond: asNumber(record.tokensPerSecond),
  }
}

function normalizeError(raw: unknown): AppError | null {
  const record = asRecord(raw)
  if (typeof record.message !== 'string') return null
  return {
    message: record.message,
    ...(typeof record.hint === 'string' ? { hint: record.hint } : {}),
    ...(typeof record.details === 'string' ? { details: record.details } : {}),
  }
}
