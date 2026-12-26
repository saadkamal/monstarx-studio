/**
 * Chats, one JSON file each in the app's data folder. Plain files keep the
 * history readable, easy to back up and free of native dependencies.
 */

import { existsSync } from 'node:fs'
import { mkdir, readdir, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { IMAGE_DATA_URL, MAX_ATTACHMENTS } from '@shared/attachments'
import { summarizeChat } from '@shared/chat-summary'
import type {
  AgentItem,
  AgentSetup,
  AgentStep,
  AgentStepKind,
  AgentStepStatus,
  AgentWork,
  AppError,
  AssistantMessage,
  Attachment,
  Chat,
  ChatMessage,
  ChatSummary,
  FileChange,
  OpenRouterChat,
  ReplyStats,
} from '@shared/types'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'

/** Ids become file names, so anything but letters, digits and hyphens is refused. */
const CHAT_ID = /^[A-Za-z0-9-]{1,64}$/
const MAX_TITLE_LENGTH = 200

export class ChatStore {
  private summaries: Promise<Map<string, ChatSummary>> | null = null

  private writes: Promise<void> = Promise.resolve()
  constructor(private readonly folder: string) {}

  private write(task: () => Promise<void>): Promise<void> {
    const next = this.writes.then(task)
    this.writes = next.catch(() => {})
    return next
  }

  /** Every chat, most recently changed first. */
  async list(): Promise<ChatSummary[]> {
    await this.writes
    const summaries = await this.loadSummaries()
    return [...summaries.values()].sort((a, b) => b.updatedAt - a.updatedAt)
  }

  has(id: string): boolean {
    return CHAT_ID.test(id) && existsSync(this.fileFor(id))
  }

  async get(id: string): Promise<Chat | null> {
    await this.writes
    return this.readChat(id)
  }

  private async readChat(id: string): Promise<Chat | null> {
    if (!CHAT_ID.test(id)) return null
    return normalizeChat(await readJsonFile(this.fileFor(id)))
  }

  async save(chat: Chat): Promise<void> {
    const valid = normalizeChat(chat)
    if (!valid) throw new Error('The chat could not be saved because it is malformed.')
    return this.write(async () => {
      const summaries = await this.loadSummaries()
      await writeJsonFile(this.fileFor(valid.id), valid)
      summaries.set(valid.id, summarizeChat(valid))
    })
  }

  async delete(id: string): Promise<void> {
    if (!CHAT_ID.test(id)) return
    return this.write(async () => {
      await rm(this.fileFor(id), { force: true })
      const summaries = await this.summaries
      summaries?.delete(id)
    })
  }

  private fileFor(id: string): string {
    return join(this.folder, `${id}.json`)
  }

  private loadSummaries(): Promise<Map<string, ChatSummary>> {
    this.summaries ??= this.readSummaries().catch((error) => {
      this.summaries = null
      throw error
    })
    return this.summaries
  }

  private async readSummaries(): Promise<Map<string, ChatSummary>> {
    await mkdir(this.folder, { recursive: true })
    const summaries = new Map<string, ChatSummary>()
    for (const name of await readdir(this.folder)) {
      if (!name.endsWith('.json')) continue
      const chat = await this.readChat(name.slice(0, -'.json'.length))
      if (chat) summaries.set(chat.id, summarizeChat(chat))
    }
    return summaries
  }
}

/** Rebuilds a chat from untrusted data; returns null when it is not a chat. */
export function normalizeChat(raw: unknown): Chat | null {
  const record = asRecord(raw)
  if (typeof record.id !== 'string' || !CHAT_ID.test(record.id)) return null
  if (!Array.isArray(record.messages)) return null
  const openRouter = normalizeRoute(record.openRouter)
  if (record.openRouter !== undefined && !openRouter) return null
  const agent = normalizeSetup(record.agent)
  const now = Date.now()
  return {
    ...(openRouter ? { openRouter } : {}),
    ...(agent ? { agent } : {}),
    id: record.id,
    title: (typeof record.title === 'string' ? record.title : '').slice(0, MAX_TITLE_LENGTH),
    createdAt: asNumber(record.createdAt) ?? now,
    updatedAt: asNumber(record.updatedAt) ?? now,
    messages: record.messages
      .map(normalizeMessage)
      .filter((message): message is ChatMessage => message !== null),
  }
}

function normalizeRoute(raw: unknown): OpenRouterChat | null {
  const route = asRecord(raw)
  const m = asRecord(route.model)
  if (typeof m.id !== 'string' || !m.id || typeof m.name !== 'string') return null
  const model = {
    id: m.id,
    name: m.name,
    images: m.images === true,
    free: m.free === true,
    contextWindow: asNumber(m.contextWindow),
    maxReply: asNumber(m.maxReply),
    inputPrice: asNumber(m.inputPrice),
    outputPrice: asNumber(m.outputPrice),
    parameters: Array.isArray(m.parameters)
      ? m.parameters.filter((p): p is string => typeof p === 'string')
      : [],
  }
  if (route.local === undefined) return { model }
  const { path, adapter, name } = asRecord(route.local)
  if (
    typeof path !== 'string' ||
    typeof name !== 'string' ||
    !(adapter === null || typeof adapter === 'string')
  )
    return null
  return { model, local: { path, adapter, name } }
}

function normalizeSetup(raw: unknown): AgentSetup | null {
  const { folder, mode } = asRecord(raw)
  if (typeof folder !== 'string' || !folder) return null
  return { folder, mode: mode === 'auto' ? 'auto' : 'ask' }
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
  const agent = normalizeWork(record.agent)
  return {
    ...base,
    role: 'assistant',
    ...(record.lane === 'local' || record.lane === 'openrouter' ? { lane: record.lane } : {}),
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
    ...(agent ? { agent } : {}),
  }
}

function normalizeWork(raw: unknown): AgentWork | null {
  const record = asRecord(raw)
  if (!Array.isArray(record.items)) return null
  return {
    items: record.items.map(normalizeItem).filter((item): item is AgentItem => item !== null),
    leaf: typeof record.leaf === 'string' ? record.leaf : null,
    changedFiles: asNumber(record.changedFiles) ?? 0,
    ...(typeof record.folder === 'string' ? { folder: record.folder } : {}),
    ...(record.partial === true ? { partial: true } : {}),
    ...(record.undone === true ? { undone: true } : {}),
    ...(Array.isArray(record.left) ? { left: record.left.map(String) } : {}),
  }
}

const STEPS: AgentStepKind[] = [
  'read',
  'list',
  'search',
  'write',
  'edit',
  'move',
  'delete',
  'folder',
  'sum',
  'command',
  'connector',
  'other',
]
const OPEN_STATUSES: AgentStepStatus[] = ['preparing', 'asking', 'running']
const STATUSES: AgentStepStatus[] = [...OPEN_STATUSES, 'done', 'failed', 'refused', 'stopped']

function normalizeItem(raw: unknown): AgentItem | null {
  const record = asRecord(raw)
  const { kind, text } = record
  if (kind === 'compacted') return { kind }
  if (kind === 'text' && typeof text === 'string') return { kind, text }
  if (kind === 'thinking' && typeof text === 'string') {
    return { kind, text, seconds: asNumber(record.seconds) }
  }
  const step = STEPS.find((each) => each === record.step)
  const status = STATUSES.find((each) => each === record.status)
  if (kind !== 'step' || !step || !status || typeof record.id !== 'string') return null
  const word = (name: 'subject' | 'output' | 'connector' | 'detail') =>
    typeof record[name] === 'string' ? record[name] : ''
  const access = (['folder', 'internet', 'full'] as const).find((each) => each === record.access)
  const normalized: AgentStep = {
    kind,
    id: record.id,
    step,
    subject: word('subject'),
    // Like the reply it is in: one saved on the way was cut off, unless a later save says otherwise.
    status: OPEN_STATUSES.includes(status) ? 'stopped' : status,
    output: word('output'),
    changes: (Array.isArray(record.changes) ? record.changes : [])
      .map(normalizeChange)
      .filter((change): change is FileChange => change !== null),
    seconds: asNumber(record.seconds),
  }
  if (typeof record.connector === 'string') normalized.connector = record.connector
  if (access) normalized.access = access
  if (typeof record.detail === 'string') normalized.detail = record.detail
  return normalized
}

function normalizeChange(raw: unknown): FileChange | null {
  const { path, kind, from, added, removed, diff } = asRecord(raw)
  const known = (['created', 'changed', 'deleted', 'moved'] as const).find((each) => each === kind)
  if (typeof path !== 'string' || !known) return null
  return {
    path,
    kind: known,
    ...(typeof from === 'string' ? { from } : {}),
    added: asNumber(added) ?? 0,
    removed: asNumber(removed) ?? 0,
    diff: typeof diff === 'string' ? diff : null,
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
    ...(typeof record.costUsd === 'number' && Number.isFinite(record.costUsd) && record.costUsd >= 0
      ? { costUsd: record.costUsd }
      : {}),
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
