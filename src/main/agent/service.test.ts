/** Which process runs a chat, and what is left of a reply when things go wrong. */

import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { AgentRequest, Chat, ChatStreamEvent } from '@shared/types'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ConnectorStore } from './connectors'
import { AgentFolders } from './folders'
import type { FromAgent, ToAgent } from './protocol'
import { type AgentPort, AgentService } from './service'

/** The agent's process, as far as the service can tell. */
class FakeProcess implements AgentPort {
  readonly got: ToAgent[] = []
  killed = false

  constructor(
    readonly say: (message: FromAgent) => void,
    readonly exit: () => void,
  ) {}

  send(message: ToAgent): void {
    this.got.push(message)
  }

  kill(): void {
    this.killed = true
    setImmediate(this.exit)
  }

  event(streamId: string, event: Record<string, unknown>): void {
    this.say({ type: 'event', event: { streamId, ...event } as ChatStreamEvent })
  }

  prompted(streamId: string): boolean {
    return this.got.some((each) => each.type === 'prompt' && each.prompt.streamId === streamId)
  }

  get types(): string[] {
    return this.got.map((message) => message.type)
  }
}

let base: string
let work: string
let other: string
let processes: FakeProcess[]
let events: ChatStreamEvent[]
let attention: string[]
let connectors: ConnectorStore
let service: AgentService
/** Whether a process answers as soon as it is started. */
let starts: boolean

const PARAMS = { contextLength: 8192, replyLength: 1024, systemPrompt: 'Be brief.' }

function request(chatId: string, number = 1): AgentRequest {
  return {
    streamId: `${chatId}-stream-${number}`,
    chatId,
    messageId: `${chatId}-message-${number}`,
    setup: { folder: work, mode: 'ask' },
    openRouterModel: null,
    history: [],
    text: 'Do it',
    images: ['data:image/png;base64,AAAA'],
    params: PARAMS as AgentRequest['params'],
  }
}

const settled = () => new Promise((resolve) => setTimeout(resolve, 20))
const ofType = (type: string) => events.filter((event) => event.type === type)
const running = async (chatId: string, number = 1) => {
  const { streamId } = request(chatId, number)
  service.start(request(chatId, number))
  return vi.waitFor(() => {
    const process = processes.find((each) => each.prompted(streamId))
    if (!process) throw new Error('not prompted yet')
    return process
  })
}

beforeEach(async () => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'agent-service-')))
  work = join(base, 'work')
  other = join(base, 'other')
  for (const folder of [work, other]) mkdirSync(folder)
  processes = []
  const heard: ChatStreamEvent[] = []
  events = heard
  attention = []
  starts = true
  const root = join(base, 'data', 'agent')
  mkdirSync(root, { recursive: true })
  const folders = new AgentFolders({
    file: join(root, 'folders.json'),
    home: join(base, 'home'),
    appData: join(base, 'data'),
  })
  folders.allow(work)
  folders.allow(other)
  await folders.flush()
  connectors = new ConnectorStore(join(root, 'connectors.json'), {
    available: () => true,
    encrypt: (text) => text,
    decrypt: (text) => text,
  })
  service = new AgentService({
    root,
    harness: 'harness.js',
    systemTemp: tmpdir(),
    launch: ({ onMessage, onExit }) => {
      const process = new FakeProcess(onMessage, onExit)
      processes.push(process)
      if (starts) setImmediate(() => onMessage({ type: 'started' }))
      return process
    },
    folders,
    connectors,
    route: async () => ({
      baseUrl: 'http://127.0.0.1:1/v1',
      modelId: 'model',
      name: 'Model',
      apiKey: null,
      headers: {},
      contextLength: 8192,
      replyLength: 1024,
      images: false,
      body: {},
    }),
    describeError: (reason) => ({ message: `In words: ${reason}` }),
    emit: (event) => heard.push(event),
    onAttention: (reason, chatId) => attention.push(`${reason} ${chatId}`),
    openUrl: () => {},
    readDocument: async (name) => ({ text: `The text of ${name}` }),
    trash: async () => {},
  })
})

afterEach(async () => {
  vi.useRealTimers()
  service.dispose()
  await connectors.flush()
  rmSync(base, { recursive: true, force: true })
})

describe('a reply', () => {
  it('goes to a process of its own, and its events to the window', async () => {
    const process = await running('a')
    expect(process.types).toEqual(['open', 'prompt'])
    const prompt = process.got[1]
    if (prompt?.type !== 'prompt') throw new Error('no prompt')
    expect(prompt.prompt).toMatchObject({ text: 'Do it', systemPrompt: 'Be brief.', images: [] })
    process.event('a-stream-1', { type: 'delta', content: 'Hi', reasoning: '' })
    process.say({ type: 'asking' })
    process.event('a-stream-1', { type: 'done', finishReason: 'stop', stats: null })
    // What comes after the end belongs to no reply.
    process.event('a-stream-1', { type: 'delta', content: 'late', reasoning: '' })
    expect(events.map((event) => event.type)).toEqual(['delta', 'done'])
    expect(attention).toEqual(['asking a', 'done a'])
  })

  it('is given the text of documents it reads', async () => {
    const process = await running('a')
    process.say({ type: 'read-document', id: 7, name: 'a.pdf', data: new Uint8Array() })
    await vi.waitFor(() =>
      expect(process.got.at(-1)).toEqual({
        type: 'document',
        id: 7,
        result: { text: 'The text of a.pdf' },
      }),
    )
  })

  it('uses the same process again, unless what it was opened with has changed', async () => {
    const first = await running('a')
    expect(() => service.start(request('a', 2))).toThrow('busy')
    first.event('a-stream-1', { type: 'done', finishReason: 'stop', stats: null })
    await running('a', 2)
    expect(processes).toHaveLength(1)
    first.event('a-stream-2', { type: 'done', finishReason: 'stop', stats: null })
    connectors.save({
      id: null,
      name: 'Notes',
      target: { type: 'program', command: 'notes', args: [] },
      secrets: [],
    })
    await running('a', 3)
    expect(processes).toHaveLength(2)
    expect(first.killed).toBe(true)
  })

  it('keeps what was allowed for the chat, for the same folder and connectors', async () => {
    const connector = (id: string | null, url: string) =>
      connectors.save({ id, name: 'Notes', target: { type: 'web', url }, secrets: [] })
    const allowedAt = (process: FakeProcess) => {
      const open = process.got[0]
      return open?.type === 'open' ? open.space.allowed : null
    }
    const done = { type: 'done', finishReason: 'stop', stats: null }
    const id = connector(null, 'https://one.example/mcp')
    const first = await running('a')
    expect(allowedAt(first)).toEqual([])
    first.say({ type: 'allowed', grant: 'files' })
    first.say({ type: 'allowed', grant: 'connector:mcp__notes__send' })
    first.event('a-stream-1', done)
    // The same process goes on, though it has told of something new.
    await running('a', 2)
    expect(processes).toHaveLength(1)
    first.event('a-stream-2', done)

    // Another chat ends it, and knows nothing of what was allowed in this one.
    const stranger = await running('b')
    expect(first.killed).toBe(true)
    expect(allowedAt(stranger)).toEqual([])
    first.say({ type: 'allowed', grant: 'command:internet' }) // from a process that is gone
    stranger.event('b-stream-1', done)
    const second = await running('a', 3)
    expect(allowedAt(second)).toEqual(['files', 'connector:mcp__notes__send'])
    second.event('a-stream-3', done)

    // The same name may now stand for another service.
    connector(id, 'https://two.example/mcp')
    const third = await running('a', 4)
    expect(allowedAt(third)).toEqual(['files'])
    third.event('a-stream-4', done)

    service.start({ ...request('a', 5), setup: { folder: other, mode: 'ask' } })
    const fourth = await vi.waitFor(() => {
      const process = processes.find((each) => each.prompted('a-stream-5'))
      if (!process) throw new Error('not prompted yet')
      return process
    })
    expect(allowedAt(fourth)).toEqual([])
    fourth.say({ type: 'allowed', grant: 'files' })
    fourth.event('a-stream-5', done)
    await service.forget('a')
    expect(allowedAt(await running('a', 6))).toEqual([])
  })

  it('tells the next process which connectors did not answer', async () => {
    const lateAt = (process: FakeProcess) => {
      const open = process.got[0]
      return open?.type === 'open' ? open.space.late : null
    }
    const first = await running('a')
    expect(lateAt(first)).toEqual([])
    first.say({ type: 'late', connectors: ['c1'] })
    expect(lateAt(await running('b'))).toEqual(['c1'])
    first.say({ type: 'late', connectors: [] })
    expect(lateAt(await running('c'))).toEqual([])
  })

  it('ends an idle process once another chat needs one, but none at work', async () => {
    const first = await running('a')
    const second = await running('b')
    expect(first.killed).toBe(false)
    first.event('a-stream-1', { type: 'done', finishReason: 'stop', stats: null })
    second.event('b-stream-1', { type: 'done', finishReason: 'stop', stats: null })
    await running('b', 2)
    expect(first.killed).toBe(true)
    expect(second.killed).toBe(false)
  })

  it('leaves a process alone that another chat is still starting', async () => {
    starts = false
    service.start(request('a'))
    await vi.waitFor(() => expect(processes).toHaveLength(1))
    service.start(request('b'))
    await vi.waitFor(() => expect(processes).toHaveLength(2))
    expect(processes[0]?.killed).toBe(false)
    processes[0]?.say({ type: 'started' })
    await vi.waitFor(() => expect(processes[0]?.prompted('a-stream-1')).toBe(true))
  })

  it('says in words what went wrong', async () => {
    const process = await running('a')
    process.event('a-stream-1', { type: 'error', error: { message: 'raw' } })
    expect(ofType('error')).toMatchObject([{ error: { message: 'In words: raw' } }])
    service.start({ ...request('b'), setup: { folder: base, mode: 'ask' } })
    await settled()
    expect(ofType('error')).toHaveLength(2)
    expect(processes).toHaveLength(1)
  })
})

describe('stopping', () => {
  it('asks the process first, and ends it when it does not listen', async () => {
    const process = await running('a')
    vi.useFakeTimers()
    service.stop('a-stream-1')
    service.stop('a-stream-1')
    expect(process.types).toEqual(['open', 'prompt', 'stop'])
    await vi.advanceTimersByTimeAsync(3000)
    expect(process.killed).toBe(false)
    await vi.advanceTimersByTimeAsync(2000)
    vi.useRealTimers()
    expect(process.killed).toBe(true)
    await vi.waitFor(() => expect(ofType('done')).toMatchObject([{ stopped: true }]))
    expect(ofType('agent-result')).toMatchObject([{ result: { leaf: null, changedFiles: 0 } }])
  })

  it('can be for the model in the app only, or for those of OpenRouter', async () => {
    const own = await running('a')
    service.start({ ...request('b'), openRouterModel: 'some/model' })
    const hosted = await vi.waitFor(() => {
      const process = processes.find((each) => each.prompted('b-stream-1'))
      if (!process) throw new Error('not prompted yet')
      return process
    })
    service.stopAll('openrouter')
    expect([own, hosted].map((process) => process.types.includes('stop'))).toEqual([false, true])
    service.stopAll('engine')
    expect(own.types).toContain('stop')
  })

  it('waits for what a command changed when the app quits', async () => {
    const process = await running('a')
    const copies = join(base, 'data', 'agent', 'chats', 'a', 'changes', 'a-message-1')
    const { exit } = process
    process.kill = () => {
      setTimeout(() => {
        mkdirSync(copies, { recursive: true })
        const files = [
          ['a.txt', { before: 'nothing', after: 'x' }],
          ['b.mov', { before: 'unknown', after: null }],
        ]
        writeFileSync(
          join(copies, 'changes.json'),
          JSON.stringify({ version: 1, root: work, files }),
        )
        exit()
      }, 50)
    }
    await service.close()
    expect(service.working).toBe(false)
    expect(ofType('agent-result')).toMatchObject([{ result: { changedFiles: 2, partial: true } }])
    expect(ofType('done')).toMatchObject([{ stopped: true }])

    // The same is found out for a chat that was saved while it still worked.
    const message = { id: 'a-message-1', role: 'assistant', content: '' }
    const agent = { items: [], leaf: null, changedFiles: 0 }
    const saved = { id: 'a', messages: [{ ...message, agent }] } as unknown as Chat
    expect((await service.withChanges(saved)).messages).toMatchObject([
      { agent: { changedFiles: 2, partial: true } },
    ])
  })

  it('works before the process has started', async () => {
    starts = false
    service.start(request('a'))
    service.stop('a-stream-1')
    await vi.waitFor(() => expect(processes).toHaveLength(1))
    processes[0]?.say({ type: 'started' })
    await vi.waitFor(() => expect(ofType('done')).toMatchObject([{ stopped: true }]))
    expect(processes[0]?.types).toEqual(['open'])
  })
})

describe('a process that ends by itself', () => {
  it('leaves a reply that says so, with what it had changed', async () => {
    const process = await running('a')
    const copies = join(base, 'data', 'agent', 'chats', 'a', 'changes', 'a-message-1')
    mkdirSync(copies, { recursive: true })
    writeFileSync(join(copies, 'changes.json'), JSON.stringify({ files: {} }))
    process.exit()
    await vi.waitFor(() => expect(ofType('error')).toHaveLength(1))
    expect(ofType('error')).toMatchObject([
      { error: { message: expect.stringContaining('stopped unexpectedly') } },
    ])
    expect(ofType('agent-result')).toHaveLength(1)
    // The next message starts another.
    await running('a', 2)
    expect(processes).toHaveLength(2)
  })

  it('leaves an error when it never started', async () => {
    starts = false
    service.start(request('a'))
    await vi.waitFor(() => expect(processes).toHaveLength(1))
    processes[0]?.exit()
    await vi.waitFor(() => expect(ofType('error')).toHaveLength(1))
  })
})

describe('what is kept for a chat', () => {
  it('is finished for a reply the app did not live to see the end of, but not for one at work', async () => {
    const store = (reply: string) => join(base, 'data', 'agent', 'chats', 'a', 'changes', reply)
    writeFileSync(join(work, 'new.txt'), 'made by a command')
    for (const reply of ['a-message-1', 'crashed']) {
      mkdirSync(store(reply), { recursive: true })
      const before = { version: 1, root: work, files: [], folders: [] }
      writeFileSync(join(store(reply), 'folder.json'), JSON.stringify(before))
    }
    await running('a')
    await service.tidy(() => true)
    expect(existsSync(join(store('a-message-1'), 'folder.json'))).toBe(true)
    expect(existsSync(join(store('crashed'), 'folder.json'))).toBe(false)
    const record = JSON.parse(readFileSync(join(store('crashed'), 'changes.json'), 'utf8'))
    expect(record.files).toMatchObject([['new.txt', { before: 'nothing' }]])
  })

  it('keeps downloads apart for each folder, and only while they are used', async () => {
    const first = await running('a')
    const cache = (process: { got: ToAgent[] }) => {
      const [open] = process.got
      return open?.type === 'open' ? open.space.cache : ''
    }
    service.start({ ...request('b'), setup: { folder: other, mode: 'ask' } })
    await vi.waitFor(() => expect(processes[1]?.types).toContain('prompt'))
    const second = processes[1] ?? first
    expect(cache(first)).not.toBe(cache(second))
    const old = Date.now() / 1000 - 31 * 24 * 3600
    utimesSync(cache(first), old, old)
    await service.tidy(() => true)
    expect([first, second].map((process) => existsSync(cache(process)))).toEqual([false, true])
  })

  it('goes with the chat, and copies go after a month', async () => {
    const process = await running('a')
    const chats = join(base, 'data', 'agent', 'chats')
    const copies = (name: string) => join(chats, 'a', 'changes', name)
    for (const name of ['old', 'new']) mkdirSync(copies(name), { recursive: true })
    const old = Date.now() / 1000 - 31 * 24 * 3600
    utimesSync(copies('old'), old, old)
    await expect(service.undo('a', 'new', work)).rejects.toThrow('still working')
    process.event('a-stream-1', { type: 'done', finishReason: 'stop', stats: null })
    mkdirSync(join(chats, 'deleted', 'changes'), { recursive: true })
    await service.tidy((id) => id === 'a')
    expect(existsSync(join(chats, 'deleted'))).toBe(false)
    expect(existsSync(copies('old'))).toBe(false)
    expect(existsSync(copies('new'))).toBe(true)
    expect(await service.undo('a', 'old', work)).toEqual({ restored: 0, skipped: [], gone: true })
    // As it ends, a process still writes down what it knows.
    const { exit } = process
    process.kill = () => {
      process.killed = true
      setTimeout(() => {
        mkdirSync(copies('late'), { recursive: true })
        exit()
      }, 20)
    }
    await service.forget('a')
    expect(process.killed).toBe(true)
    expect(existsSync(join(chats, 'a'))).toBe(false)
  })
})

describe('checking a connector', () => {
  it('uses a process of its own and notes the answer', async () => {
    const id = connectors.save({
      id: null,
      name: 'Notes',
      target: { type: 'web', url: 'https://notes.example/mcp' },
      secrets: [],
    })
    const checking = service.check(id, false)
    await vi.waitFor(() => expect(processes[0]?.types).toEqual(['open', 'check']))
    processes[0]?.say({ type: 'checked', result: { state: 'connected', tools: ['find'] } })
    await checking
    expect(connectors.list()[0]?.check).toEqual({ state: 'connected', tools: ['find'] })
    expect(processes[0]?.killed).toBe(true)
  })
})
