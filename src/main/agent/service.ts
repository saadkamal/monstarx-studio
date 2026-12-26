/**
 * Runs agent chats: gives each a process of its own, passes on what it
 * reports, and ends it when it is no longer needed.
 *
 * A process holds the chat's session, so the next message goes on at once. It
 * is ended after a while without one, when another chat needs the memory, or
 * when it does not stop when told to. What it needs to go on later is on disk.
 */

import { createHash } from 'node:crypto'
import { realpathSync } from 'node:fs'
import { mkdir, readdir, rm, stat, utimes } from 'node:fs/promises'
import { join } from 'node:path'
import { t } from '@shared/i18n'
import type {
  AgentAnswer,
  AgentRequest,
  AgentUndoResult,
  AppError,
  Chat,
  ChatStreamEvent,
  ConnectorCheck,
  DocumentRead,
} from '@shared/types'
import type { ConnectorStore } from './connectors'
import type { AgentFolders } from './folders'
import { isForConnector } from './permissions'
import type { AgentSpace, ConnectorLaunch, FromAgent, ModelRoute, ToAgent } from './protocol'
import { savedChanges, undoChanges } from './undo'

const IDLE_MS = 10 * 60 * 1000
/** How long a stopped reply may take to end before its process is ended. */
const STOP_MS = 4000
/** The longest the app waits for that when it quits. */
const CLOSE_MS = 3000
/** Copies for undoing are kept this long after the reply, and downloads after their last use. */
const KEEP_MS = 30 * 24 * 60 * 60 * 1000
/** How long after a process the command it was running ends too, at most. */
const COMMAND_ENDS_MS = 200
/** A sign-in happens in the browser, and people take their time. */
const SIGN_IN_MS = 5 * 60 * 1000
const CHECK_MS = 45_000

/** The agent's process, or a stand-in for it in tests. */
export interface AgentPort {
  send(message: ToAgent): void
  kill(): void
}

export type LaunchAgent = (options: {
  temp: string
  onMessage: (message: FromAgent) => void
  onExit: () => void
}) => AgentPort

export interface AgentServiceOptions {
  /** Holds everything the agent keeps: conversations, copies, downloads. */
  root: string
  harness: string
  systemTemp: string
  launch: LaunchAgent
  folders: AgentFolders
  connectors: ConnectorStore
  /** Where the request's model is; throws, in words for the user, when it cannot be used. */
  route: (request: AgentRequest) => Promise<ModelRoute>
  describeError: (reason: string, request: AgentRequest) => AppError
  emit: (event: ChatStreamEvent) => void
  /** The agent asks something, or is done, while the user may be elsewhere. */
  onAttention: (reason: 'asking' | 'done', chatId: string) => void
  openUrl: (url: string) => void
  /** Takes the text out of a PDF or Office file. */
  readDocument: (name: string, data: Uint8Array) => Promise<DocumentRead>
  /** Moves something to the Trash. Rejects where there is none. */
  trash: (path: string) => Promise<void>
}

interface Reply {
  request: AgentRequest
  /** Told to stop, perhaps before its process had started. */
  stopped: boolean
  result: boolean
  killer?: ReturnType<typeof setTimeout>
}

interface Worker {
  port: AgentPort
  /** What it was opened with; anything else needs a new one. */
  space: string
  reply: Reply | null
  /** It is being started for a reply, which is not given to it yet. */
  starting: boolean
  idle?: ReturnType<typeof setTimeout>
  /** Resolves once the process is gone, and writes nothing any more. */
  ended: Promise<void>
}

/** What the user allowed for the rest of a chat, and what that was about. */
interface Allowed {
  folder: string
  /** Which services and programs the connectors' names stood for. */
  connectors: string
  grants: Set<string>
}

export class AgentService {
  private readonly workers = new Map<string, Worker>()
  /** By chat. Kept while the app runs, and never on disk. */
  private readonly allowed = new Map<string, Allowed>()
  /** Connectors that did not connect in time the last time, by their id. */
  private late: string[] = []
  /** Every reply being prepared or written, by its stream. */
  private readonly replies = new Map<string, Reply>()

  constructor(private readonly options: AgentServiceOptions) {}

  /** Starts a reply; everything after this, failures included, comes as events. */
  start(request: AgentRequest): void {
    const { streamId, chatId } = request
    if (this.replies.has(streamId) || this.busy(chatId)) throw new Error('The agent is busy.')
    const reply: Reply = { request, stopped: false, result: false }
    this.replies.set(streamId, reply)
    void this.run(reply).catch((error: unknown) => {
      this.end(reply, {
        type: 'error',
        error: this.options.describeError(describe(error), request),
      })
    })
  }

  answer(streamId: string, stepId: string, answer: AgentAnswer): void {
    this.workerOf(streamId)?.port.send({ type: 'answer', stepId, answer })
  }

  stop(streamId: string): void {
    const reply = this.replies.get(streamId)
    if (!reply || reply.stopped) return
    reply.stopped = true
    const worker = this.workerOf(streamId)
    if (!worker) return // still being prepared; `run` sees it
    worker.port.send({ type: 'stop' })
    reply.killer = setTimeout(() => this.dispose(reply.request.chatId), STOP_MS)
  }

  /** Stops the replies of the app's engine, those of OpenRouter, or all. */
  stopAll(which?: 'engine' | 'openrouter'): void {
    for (const [streamId, { request }] of this.replies) {
      const from = request.openRouterModel === null ? 'engine' : 'openrouter'
      if (which === undefined || which === from) this.stop(streamId)
    }
  }

  /** Ends every process, or that of one chat. */
  dispose(chatId?: string): void {
    for (const [id, worker] of chatId === undefined ? [...this.workers] : this.entry(chatId)) {
      this.workers.delete(id)
      clearTimeout(worker.idle)
      worker.port.kill()
      if (worker.reply) void this.cutShort(worker, worker.reply)
    }
  }

  /** Whether an agent is at work. */
  get working(): boolean {
    return this.replies.size > 0
  }

  /** Ends everything as the app quits, once what was changed until then has been noted. */
  async close(): Promise<void> {
    for (const reply of this.replies.values()) reply.stopped = true
    this.dispose()
    const until = Date.now() + CLOSE_MS
    while (this.working && Date.now() < until) {
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
    this.replies.clear()
  }

  async undo(chatId: string, messageId: string, folder: string): Promise<AgentUndoResult> {
    if (this.busy(chatId)) throw new Error(t('agent.error.busy'))
    const store = join(this.chatFolder(chatId), 'changes', messageId)
    return undoChanges(store, realpathSync.native(folder), {
      name: t('agent.undoneFolder', { time: timeForName(new Date()) }),
      trash: this.options.trash,
    })
  }

  /** A saved chat, with what is known of the changes of replies the app did not live to see the end of. */
  async withChanges(chat: Chat): Promise<Chat> {
    const messages = await Promise.all(
      chat.messages.map(async (message) => {
        if (message.role !== 'assistant' || !message.agent) return message
        const { leaf, undone } = message.agent
        if (leaf !== null || undone || this.isWriting(message.id)) return message
        const store = join(this.chatFolder(chat.id), 'changes', message.id)
        const { changedFiles, partial } = await savedChanges(store)
        if (changedFiles === 0) return message
        const { partial: _before, ...agent } = message.agent
        return { ...message, agent: { ...agent, changedFiles, ...(partial ? { partial } : {}) } }
      }),
    )
    return { ...chat, messages }
  }

  /** Deletes what the agent kept for a chat. */
  async forget(chatId: string): Promise<void> {
    const worker = this.workers.get(chatId)
    this.dispose(chatId)
    this.allowed.delete(chatId)
    await worker?.ended // it saves its record as it ends
    await rm(this.chatFolder(chatId), { recursive: true, force: true })
  }

  /**
   * Deletes copies too old to be undone with any more, what commands left
   * behind, and everything kept for chats that are gone. Finds out what
   * replies changed that the app did not live to see the end of, before the
   * user changes more.
   */
  async tidy(exists: (chatId: string) => boolean, now = Date.now()): Promise<void> {
    const { root } = this.options
    for (const temp of ['temp', 'output', join('outside', 'temp')]) {
      await rm(join(root, temp), { recursive: true, force: true })
    }
    await deleteOld(join(root, 'cache'), now)
    const chats = join(root, 'chats')
    for (const chat of await names(chats)) {
      if (!exists(chat)) {
        await rm(join(chats, chat), { recursive: true, force: true })
        continue
      }
      const changes = join(chats, chat, 'changes')
      await deleteOld(changes, now)
      for (const reply of await names(changes)) {
        if (!this.isWriting(reply)) await savedChanges(join(changes, reply)).catch(() => {})
      }
    }
  }

  /** Connects to one connector in a process of its own and notes what it says. */
  async check(id: string, signIn: boolean): Promise<void> {
    const { connectors } = this.options
    const [launch] = connectors.launches(id)
    if (!launch) return
    const work = join(this.options.root, 'check')
    await mkdir(work, { recursive: true })
    const result = await new Promise<ConnectorCheck>((resolve) => {
      const timer = setTimeout(
        () => finish({ state: 'failed', reason: t('connectors.error.timeout') }),
        signIn ? SIGN_IN_MS : CHECK_MS,
      )
      const finish = (check: ConnectorCheck) => {
        clearTimeout(timer)
        resolve(check)
        port.kill()
      }
      const port = this.options.launch({
        temp: join(this.options.root, 'output', 'check'),
        onExit: () => finish({ state: 'failed', reason: t('connectors.error.timeout') }),
        onMessage: (message) => {
          if (message.type === 'started') {
            port.send({ type: 'open', space: this.space('check', work, [launch]) })
            port.send({ type: 'check', connector: launch.name, signIn })
          } else if (message.type === 'checked') finish(message.result)
          else this.onCommon(message)
        },
      })
    })
    connectors.setCheck(id, result)
    if (result.state !== 'failed') this.late = this.late.filter((each) => each !== id)
    // Chats open now were started without what this may have changed.
    this.disposeIdle()
  }

  // --- A reply ------------------------------------------------------------------

  private async run(reply: Reply): Promise<void> {
    const { request } = reply
    const { chatId } = request
    const folder = await this.options.folders.require(request.setup.folder)
    const route = await this.options.route(request)
    const worker = await this.workerFor(chatId, folder)
    worker.starting = false
    if (reply.stopped) {
      this.end(reply, { type: 'done', stopped: true, finishReason: null, stats: null })
      return
    }
    clearTimeout(worker.idle)
    worker.reply = reply
    worker.port.send({
      type: 'prompt',
      prompt: {
        streamId: request.streamId,
        messageId: request.messageId,
        mode: request.setup.mode,
        history: request.history,
        text: request.text,
        images: route.images ? request.images : [],
        systemPrompt: request.params.systemPrompt,
        route,
      },
    })
  }

  private async workerFor(chatId: string, folder: string): Promise<Worker> {
    // A model on this computer answers one at a time, so idle processes only cost memory.
    this.disposeIdle(chatId)
    const launches = this.options.connectors.launches()
    const space = {
      ...this.space(chatId, folder, launches),
      late: this.late,
      allowed: [...this.allowedIn(chatId, folder, launches)],
    }
    // These change by themselves.
    const { signIns: _signIns, late: _late, allowed: _allowed, ...fixed } = space
    const key = JSON.stringify(fixed)
    const open = this.workers.get(chatId)
    if (open?.space === key) return open
    this.dispose(chatId)
    for (const own of [space.output, space.cache]) await mkdir(own, { recursive: true })
    const used = new Date()
    await utimes(space.cache, used, used)
    return new Promise((resolve, reject) => {
      let gone = () => {}
      const worker: Worker = {
        space: key,
        reply: null,
        starting: true,
        ended: new Promise((done) => {
          gone = done
        }),
        port: this.options.launch({
          temp: space.output,
          onMessage: (message) => {
            if (message.type === 'started') {
              worker.port.send({ type: 'open', space })
              resolve(worker)
            } else this.onMessage(chatId, worker, message)
          },
          onExit: () => {
            gone()
            reject(new Error(t('agent.error.ended')))
            if (this.workers.get(chatId) !== worker) return
            this.workers.delete(chatId)
            clearTimeout(worker.idle)
            if (worker.reply) void this.cutShort(worker, worker.reply)
          },
        }),
      }
      this.workers.set(chatId, worker)
    })
  }

  /**
   * What the user allowed in this chat before. It was about the folder and the
   * connectors as they were then, and does not carry over to others.
   */
  private allowedIn(chatId: string, folder: string, launches: ConnectorLaunch[]): Set<string> {
    const connectors = JSON.stringify(launches.map(({ id, name, target }) => [id, name, target]))
    const before = this.allowed.get(chatId)
    const grants = new Set(before?.folder === folder ? before.grants : [])
    if (before?.connectors !== connectors) {
      for (const grant of grants) if (isForConnector(grant)) grants.delete(grant)
    }
    this.allowed.set(chatId, { folder, connectors, grants })
    return grants
  }

  private onMessage(chatId: string, worker: Worker, message: FromAgent): void {
    if (message.type === 'asking') {
      this.options.onAttention('asking', chatId)
      return
    }
    if (message.type === 'allowed') {
      if (this.workers.get(chatId) === worker) this.allowed.get(chatId)?.grants.add(message.grant)
      return
    }
    if (message.type === 'late') {
      this.late = message.connectors
      return
    }
    if (message.type === 'read-document') {
      void this.options
        .readDocument(message.name, message.data)
        .then((result) => worker.port.send({ type: 'document', id: message.id, result }))
      return
    }
    if (message.type !== 'event') {
      this.onCommon(message)
      return
    }
    const { event } = message
    const { reply } = worker
    if (!reply || event.streamId !== reply.request.streamId) return
    if (event.type === 'agent-result') reply.result = true
    if (event.type !== 'done' && event.type !== 'error') {
      this.options.emit(event)
      return
    }
    worker.reply = null
    worker.idle = setTimeout(() => this.dispose(chatId), IDLE_MS)
    worker.idle.unref?.()
    const { streamId: _same, ...body } = event
    this.end(
      reply,
      body.type === 'error'
        ? { ...body, error: this.options.describeError(body.error.message, reply.request) }
        : body,
    )
    if (!reply.stopped) this.options.onAttention('done', chatId)
  }

  private onCommon(message: FromAgent): void {
    if (message.type === 'sign-in') this.options.connectors.setSignIn(message.key, message.state)
    if (message.type === 'open-url') this.options.openUrl(message.url)
  }

  /** Ends a reply whose process is gone, with what is known of its changes. */
  private async cutShort(worker: Worker, reply: Reply): Promise<void> {
    await worker.ended // its last act is to note what a command changed
    const { chatId, messageId, streamId } = reply.request
    if (!reply.result) {
      await new Promise((resolve) => setTimeout(resolve, COMMAND_ENDS_MS))
      const store = join(this.chatFolder(chatId), 'changes', messageId)
      const saved = await savedChanges(store).catch(() => ({ changedFiles: 0, partial: true }))
      const { changedFiles, partial } = saved
      const result = { leaf: null, changedFiles, ...(partial ? { partial } : {}) }
      this.options.emit({ streamId, type: 'agent-result', result })
    }
    this.end(
      reply,
      reply.stopped
        ? { type: 'done', stopped: true, finishReason: null, stats: null }
        : { type: 'error', error: { message: t('agent.error.ended') } },
    )
  }

  private end(reply: Reply, event: EndEvent): void {
    const { streamId } = reply.request
    clearTimeout(reply.killer)
    if (this.replies.delete(streamId)) this.options.emit({ streamId, ...event })
  }

  private busy(chatId: string): boolean {
    return [...this.replies.values()].some((reply) => reply.request.chatId === chatId)
  }

  /** Whether this message is a reply still at work, whose record is its own to keep. */
  private isWriting(messageId: string): boolean {
    return [...this.replies.values()].some((reply) => reply.request.messageId === messageId)
  }

  private workerOf(streamId: string): Worker | undefined {
    return [...this.workers.values()].find((each) => each.reply?.request.streamId === streamId)
  }

  private disposeIdle(except?: string): void {
    for (const [id, worker] of this.workers) {
      if (id !== except && !worker.reply && !worker.starting) this.dispose(id)
    }
  }

  private entry(chatId: string): [string, Worker][] {
    const worker = this.workers.get(chatId)
    return worker ? [[chatId, worker]] : []
  }

  private chatFolder(chatId: string): string {
    return join(this.options.root, 'chats', chatId)
  }

  private space(chatId: string, folder: string, connectors: AgentSpace['connectors']): AgentSpace {
    const { root, harness, systemTemp } = this.options
    const chat = this.chatFolder(chatId)
    return {
      harness,
      folder,
      home: join(root, 'home'),
      session: join(chat, 'session.jsonl'),
      changes: join(chat, 'changes'),
      temp: join(root, 'temp', chatId),
      // Of each folder its own: what a command leaves there, a later one may run.
      cache: join(root, 'cache', createHash('sha256').update(folder).digest('hex').slice(0, 16)),
      output: join(root, 'output', chatId),
      outside: join(root, 'outside'),
      systemTemp,
      connectors,
      signIns: this.options.connectors.signIns(),
      late: [],
      allowed: [],
    }
  }
}

type EndEvent = ChatStreamEvent extends infer E
  ? E extends { type: 'done' | 'error' }
    ? Omit<E, 'streamId'>
    : never
  : never

/** The time, as far as the name of a file can hold it. */
function timeForName(now: Date): string {
  const two = (part: number) => String(part).padStart(2, '0')
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(two).join('-')
  return `${day} ${[now.getHours(), now.getMinutes(), now.getSeconds()].map(two).join('.')}`
}

/** Deletes what in a folder has not been touched for long. */
async function deleteOld(folder: string, now: number): Promise<void> {
  for (const name of await names(folder)) {
    const full = join(folder, name)
    const { mtimeMs } = await stat(full).catch(() => ({ mtimeMs: now }))
    if (now - mtimeMs > KEEP_MS) await rm(full, { recursive: true, force: true })
  }
}

async function names(folder: string): Promise<string[]> {
  return readdir(folder).catch(() => [])
}

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}
