import { readFile } from 'node:fs/promises'
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'
import { modelInfo } from '@shared/testing'
import type { EngineState, ShareClient, ShareState } from '@shared/types'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { temporaryFolder } from '../testing'
import {
  type ClientRequest,
  clientAddress,
  computerName,
  describeApp,
  RECENT_MS,
  RECONNECT_MS,
  ShareClients,
} from './clients'
import { AccessKeys, keysMatch, makeShareKey, normalizeShareKey } from './keys'
import { Presence } from './presence'
import {
  AddressError,
  describeOllamaModel,
  parseAddress,
  probeAt,
  readPeerDetails,
  remoteTarget,
  ServerError,
  summarize,
} from './servers'
import { NetworkShare, PRESENCE_PATH } from './share'

type Handler = (request: IncomingMessage, response: ServerResponse, body: string) => void

const servers: Server[] = []
afterEach(() => {
  for (const server of servers.splice(0)) {
    server.closeAllConnections()
    server.close()
  }
})

/** A stand-in server on a free port; returns its port. */
async function standIn(handle: Handler): Promise<number> {
  const server = createServer((request, response) => {
    let body = ''
    request.on('data', (chunk) => {
      body += chunk
    })
    request.on('end', () => handle(request, response, body))
  })
  servers.push(server)
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  return (server.address() as AddressInfo).port
}

function json(response: ServerResponse, body: unknown, status = 200): void {
  response.writeHead(status, { 'content-type': 'application/json' })
  response.end(JSON.stringify(body))
}

/** Answers the routes it is given and 404s the rest, as most servers do. */
function routes(table: Record<string, unknown>): Handler {
  return (request, response) => {
    const path = new URL(request.url ?? '/', 'http://x').pathname
    if (path in table) json(response, table[path])
    else json(response, { error: 'not found' }, 404)
  }
}

const at = (port: number) => parseAddress(`127.0.0.1:${port}`)

describe('addresses', () => {
  it('read what people type: a name or IP, a port, a scheme, /v1 or none', () => {
    expect(parseAddress(' 192.168.1.20 ')).toEqual({
      host: '192.168.1.20',
      port: null,
      baseUrl: 'http://192.168.1.20/v1',
    })
    expect(parseAddress('studio.local:8090')).toMatchObject({
      port: 8090,
      baseUrl: 'http://studio.local:8090/v1',
    })
    expect(parseAddress('https://models.example.com/v1/')).toMatchObject({
      baseUrl: 'https://models.example.com/v1',
    })
    expect(parseAddress('http://host:1234/api/v1').baseUrl).toBe('http://host:1234/api/v1')
  })

  it('refuse anything that is not a plain web address', () => {
    for (const bad of ['', '   ', 'ftp://host', 'file:///etc', 'http://user:pw@host', 'host?x=1']) {
      expect(() => parseAddress(bad)).toThrow(AddressError)
    }
  })
})

describe('servers', () => {
  it('tell LM Studio by its own API, with context sizes, image models and tools', async () => {
    const port = await standIn(
      routes({
        '/v1/models': { data: [{ id: 'qwen3-vl' }, { id: 'nomic-embed' }, { id: 'phi-4' }] },
        '/api/v0/models': {
          data: [
            {
              id: 'qwen3-vl',
              type: 'vlm',
              max_context_length: 262_144,
              capabilities: ['tool_use'],
            },
            { id: 'nomic-embed', type: 'embeddings' },
            { id: 'phi-4', type: 'llm', max_context_length: 16_384, capabilities: [] },
          ],
        },
      }),
    )
    const server = await probeAt(at(port), null)
    expect(server.kind).toBe('lmstudio')
    expect(server.models).toEqual([
      {
        id: 'qwen3-vl',
        name: 'qwen3-vl',
        contextWindow: 262_144,
        acceptsImages: true,
        tools: true,
        peer: null,
      },
      {
        id: 'phi-4',
        name: 'phi-4',
        contextWindow: 16_384,
        acceptsImages: false,
        tools: false,
        peer: null,
      },
    ])
  })

  it('tell Ollama by its version, and ask it about a model once chosen', async () => {
    const port = await standIn((request, response, body) => {
      const path = new URL(request.url ?? '/', 'http://x').pathname
      if (path === '/v1/models') json(response, { data: [{ id: 'gemma3:4b' }] })
      else if (path === '/api/version') json(response, { version: '0.13.0' })
      else if (path === '/api/show' && JSON.parse(body).model === 'gemma3:4b') {
        json(response, {
          capabilities: ['completion', 'vision', 'tools'],
          model_info: { 'gemma3.context_length': 131_072 },
        })
      } else json(response, {}, 404)
    })
    const server = await probeAt(at(port), null)
    expect(server.kind).toBe('ollama')
    const [entry] = server.models
    if (!entry) throw new Error('no model')
    expect(entry.acceptsImages).toBe(false)
    expect(await describeOllamaModel(server, entry, null)).toMatchObject({
      acceptsImages: true,
      tools: true,
      contextWindow: 131_072,
    })
  })

  it('tell another MonstarX Studio by the model details it shares', async () => {
    const peer = {
      name: 'Qwen4-35B-A3B-4bit + tuned',
      architecture: 'qwen4_moe',
      contextWindow: 1_048_576,
      reasoning: { canDisable: true, efforts: [] },
      tools: true,
      acceptsImages: true,
      temperature: 0.6,
      topP: 0.95,
      sizeBytes: 32e9,
      injected: '<script>',
    }
    const port = await standIn(
      routes({ '/v1/models': { data: [{ id: 'qwen4', monstarx: peer }] } }),
    )
    const server = await probeAt(at(port), null)
    expect(server.kind).toBe('monstarx')
    expect(server.models[0]?.peer).not.toHaveProperty('injected')
    const entry = server.models[0]
    if (!entry) throw new Error('no model')
    const { target, api } = remoteTarget(server, entry)
    expect(target.model).toMatchObject({
      name: 'Qwen4-35B-A3B-4bit + tuned',
      format: 'remote',
      contextWindow: 1_048_576,
      capabilities: { reasoning: { canDisable: true, efforts: [] }, tools: true, vision: true },
      remote: { baseUrl: `http://127.0.0.1:${port}/v1`, modelId: 'qwen4', kind: 'monstarx' },
    })
    expect(api).toEqual({
      baseUrl: `http://127.0.0.1:${port}/v1`,
      modelId: 'qwen4',
      port,
      usingFallbackPort: false,
    })
  })

  it('take any OpenAI-compatible server, leaving out embedding models', async () => {
    const port = await standIn(
      routes({ '/v1/models': { data: [{ id: 'llama-3' }, { id: 'text-embedding-3' }, { x: 1 }] } }),
    )
    const server = await probeAt(at(port), null)
    expect(summarize(server)).toEqual({
      baseUrl: `http://127.0.0.1:${port}/v1`,
      host: '127.0.0.1',
      kind: 'other',
      models: [{ id: 'llama-3', name: 'llama-3', contextWindow: null, acceptsImages: false }],
    })
  })

  it('say when a key is needed or refused, and when nothing is a model server', async () => {
    const guarded = await standIn((request, response) => {
      if (request.headers.authorization === 'Bearer right') json(response, { data: [] })
      else json(response, { error: 'no' }, 401)
    })
    await expect(probeAt(at(guarded), null)).rejects.toMatchObject({ reason: 'unauthorized' })
    await expect(probeAt(at(guarded), 'right')).resolves.toMatchObject({ models: [] })
    const website = await standIn((_, response) => {
      response.writeHead(200, { 'content-type': 'text/html' })
      response.end('<html></html>')
    })
    await expect(probeAt(at(website), null)).rejects.toMatchObject({ reason: 'notOpenAi' })
    const closed = await standIn(() => {})
    servers.pop()?.close()
    await expect(probeAt(at(closed), null)).rejects.toBeInstanceOf(ServerError)
  })

  it('read only known fields from what a peer shares', () => {
    expect(readPeerDetails({ name: '' })).toBeNull()
    expect(readPeerDetails('junk')).toBeNull()
    expect(
      readPeerDetails({
        name: 'm',
        contextWindow: -5,
        reasoning: { canDisable: 'yes', efforts: ['low'] },
        sizeBytes: 'big',
      }),
    ).toEqual({
      name: 'm',
      architecture: null,
      contextWindow: null,
      reasoning: null,
      tools: false,
      acceptsImages: false,
      temperature: null,
      topP: null,
      sizeBytes: 0,
    })
  })
})

describe('access keys', () => {
  it('are easy to read out, and match however they are typed', () => {
    const key = makeShareKey()
    expect(key).toMatch(/^[2-9A-HJ-NP-Z]{5}(-[2-9A-HJ-NP-Z]{5}){3}$/)
    expect(makeShareKey()).not.toBe(key)
    expect(keysMatch(key.toLowerCase().replaceAll('-', ' '), key)).toBe(true)
    expect(keysMatch(`${key}X`, key)).toBe(false)
    expect(normalizeShareKey(' ab-cd ')).toBe('ABCD')
  })

  it('are kept encrypted on disk, and read back', async () => {
    const file = join(await temporaryFolder(), 'access-keys.json')
    const codec = {
      available: () => true,
      encrypt: (text: string) => Buffer.from(`sealed:${text}`).toString('base64'),
      decrypt: (data: string) =>
        Buffer.from(data, 'base64')
          .toString()
          .replace(/^sealed:/, ''),
    }
    const keys = new AccessKeys(file, codec)
    await keys.load()
    const share = keys.shareKey()
    keys.setServerKey('http://studio.local:8090', 'their-key')
    await keys.flush()
    const onDisk = await readFile(file, 'utf8')
    expect(onDisk).not.toContain(share)
    expect(onDisk).not.toContain('their-key')

    const again = new AccessKeys(file, codec)
    await again.load()
    expect(again.shareKey()).toBe(share)
    expect(again.serverKey('http://studio.local:8090')).toBe('their-key')
    expect(again.newShareKey()).not.toBe(share)
    again.setServerKey('http://studio.local:8090', null)
    expect(again.serverKey('http://studio.local:8090')).toBeNull()
    await again.flush()
  })
})

describe('sharing', () => {
  const KEY = 'ABCDE-FGHJK-LMNPQ-RSTUV'

  async function share(engine: () => EngineState) {
    const states: ShareState[] = []
    const sharing = new NetworkShare({
      port: 0,
      engine,
      key: () => KEY,
      describeFailure: (error) => ({ message: String(error) }),
      onState: (state) => states.push(state),
    })
    await sharing.start()
    const state = sharing.getState()
    if (state.phase !== 'on') throw new Error('sharing did not start')
    const url = `http://127.0.0.1:${state.port}`
    return { sharing, states, url }
  }

  const ask = (url: string, init: RequestInit & { key?: string } = {}) =>
    fetch(url, {
      ...init,
      headers: { ...(init.key ? { authorization: `Bearer ${init.key}` } : {}) },
    })

  it('answers only with the access key, and only while a model is loaded here', async () => {
    let engine: EngineState = { phase: 'idle' }
    const { sharing, url } = await share(() => engine)
    expect((await ask(`${url}/v1/models`)).status).toBe(401)
    expect((await ask(`${url}/v1/models`, { key: 'wrong' })).status).toBe(401)
    expect((await ask(`${url}/v1/models`, { key: KEY.toLowerCase() })).status).toBe(503)

    const model = modelInfo({ name: 'Qwen4', contextWindow: 262_144 })
    engine = {
      phase: 'ready',
      target: { model, adapter: null },
      api: {
        baseUrl: 'http://127.0.0.1:1/v1',
        modelId: 'Qwen4',
        port: 1,
        usingFallbackPort: false,
      },
      loadSeconds: 1,
      memoryBytes: null,
      contextBytesPerToken: null,
      acceptsImages: true,
      contextSize: null,
    }
    const listed = (await (await ask(`${url}/v1/models`, { key: KEY })).json()) as {
      data: unknown[]
    }
    expect(listed.data[0]).toMatchObject({
      id: 'Qwen4',
      monstarx: { name: 'Qwen4', contextWindow: 262_144, acceptsImages: true },
    })
    // The rest of the engine's API stays on this computer.
    expect((await ask(`${url}/v1/other`, { key: KEY })).status).toBe(404)

    // A model this app uses from another computer is not passed on.
    engine = { ...engine, target: { model: { ...model, remote: undefined }, adapter: null } }
    engine.target.model.remote = {
      baseUrl: 'http://x/v1',
      modelId: 'x',
      kind: 'other',
      host: 'x',
    }
    expect((await ask(`${url}/v1/models`, { key: KEY })).status).toBe(503)
    await sharing.stop()
    expect(sharing.getState()).toEqual({ phase: 'off' })
  })

  it('passes chats to the engine and streams the answer back', async () => {
    let received: { path: string; body: string; length: string | undefined } | null = null
    const enginePort = await standIn((request, response, body) => {
      received = { path: request.url ?? '', body, length: request.headers['content-length'] }
      response.writeHead(200, { 'content-type': 'text/event-stream', 'x-internal': 'secret' })
      response.write('data: {"choices":[{"delta":{"content":"Hi"}}]}\n\n')
      response.end('data: [DONE]\n\n')
    })
    const engine: EngineState = {
      phase: 'ready',
      target: { model: modelInfo(), adapter: null },
      api: {
        baseUrl: `http://127.0.0.1:${enginePort}/v1`,
        modelId: 'example',
        port: enginePort,
        usingFallbackPort: false,
      },
      loadSeconds: 1,
      memoryBytes: null,
      contextBytesPerToken: null,
      acceptsImages: false,
      contextSize: null,
    }
    const { sharing, url } = await share(() => engine)
    const body = JSON.stringify({ messages: [{ role: 'user', content: 'Hello' }], stream: true })
    const response = await fetch(`${url}/v1/chat/completions`, {
      method: 'POST',
      headers: { authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
      body,
    })
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('text/event-stream')
    expect(response.headers.get('x-internal')).toBeNull()
    expect(await response.text()).toContain('"Hi"')
    expect(received).toEqual({
      path: '/v1/chat/completions',
      body,
      length: String(Buffer.byteLength(body)),
    })
    await sharing.stop()
  })
})

describe('who is connected', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  const from = (address: string, userAgent?: string, name?: string): ClientRequest => ({
    address,
    userAgent,
    name,
  })

  function track() {
    vi.useFakeTimers()
    const changes: ShareClient[][] = []
    const clients = new ShareClients({ onChange: (list) => changes.push(list) })
    return { clients, changes }
  }

  it('lists an app for a few minutes after its last request', () => {
    const { clients } = track()
    clients.seen(from('::ffff:192.168.1.40', 'curl/8.7.1'))
    expect(clients.list()).toEqual([
      {
        address: '192.168.1.40',
        name: null,
        app: 'curl',
        present: false,
        replying: 0,
        lastSeenAt: Date.now(),
      },
    ])
    vi.advanceTimersByTime(RECENT_MS - 1)
    expect(clients.list()).toHaveLength(1)
    vi.advanceTimersByTime(1)
    expect(clients.list()).toEqual([])
  })

  it('lists another MonstarX Studio for as long as it stays connected, and not for a look', () => {
    const { clients } = track()
    const studio = from(
      '192.168.1.30',
      'MonstarXStudio/0.3.0',
      encodeURIComponent('Saad’s MacBook Air'),
    )
    // Looking at the model list before connecting lists no one.
    clients.seen(studio)
    expect(clients.list()).toEqual([])

    const leave = clients.present(studio)
    expect(clients.list()).toMatchObject([
      { name: 'Saad’s MacBook Air', app: 'MonstarX Studio', present: true },
    ])
    vi.advanceTimersByTime(RECENT_MS * 12)
    expect(clients.list()).toHaveLength(1)

    leave()
    leave() // closing twice counts once
    // Kept a moment longer, in case the network dropped it and it comes back.
    expect(clients.list()).toMatchObject([{ present: false }])
    vi.advanceTimersByTime(RECONNECT_MS)
    expect(clients.list()).toEqual([])
  })

  it('counts the replies being written, and lists a computer while one is', () => {
    const { clients, changes } = track()
    const python = from('192.168.1.41', 'OpenAI/Python 1.55.0')
    const first = clients.replying(python)
    const second = clients.replying(python)
    expect(clients.list()).toMatchObject([{ app: 'OpenAI Python', replying: 2 }])
    vi.advanceTimersByTime(RECENT_MS * 2)
    first()
    first()
    expect(clients.list()).toMatchObject([{ replying: 1 }])
    second()
    expect(clients.list()).toMatchObject([{ replying: 0 }])
    vi.advanceTimersByTime(RECENT_MS)
    expect(clients.list()).toEqual([])
    // Every change was reported once.
    expect(changes.map((list) => list.map((client) => client.replying))).toEqual([
      [1],
      [2],
      [1],
      [0],
      [],
    ])
  })

  it('shows names, apps and addresses cleaned up', () => {
    // Control and direction characters cannot reorder the text around a name.
    expect(computerName(encodeURIComponent('Studio\u202E\u0007 Mac '))).toBe('Studio Mac')
    expect(computerName('%E0%A4%A')).toBeNull()
    expect(computerName(encodeURIComponent('x'.repeat(100)))).toHaveLength(64)
    expect(computerName(undefined)).toBeNull()

    expect(describeApp('python-httpx/0.27.0')).toBe('Python')
    expect(describeApp('Python/3.12 aiohttp/3.9.5')).toBe('Python')
    expect(describeApp('OpenAI/JS 4.77.0')).toBe('OpenAI JavaScript')
    expect(describeApp('node')).toBe('Node.js')
    expect(describeApp('LibreChat/1.2 (+https://librechat.ai)')).toBe('LibreChat')
    expect(describeApp(undefined)).toBeNull()

    expect(clientAddress('::ffff:10.0.0.5')).toBe('10.0.0.5')
    expect(clientAddress('fe80::1')).toBe('fe80::1')
  })
})

describe('sharing, with who is connected', () => {
  const KEY = 'ABCDE-FGHJK-LMNPQ-RSTUV'

  it('lists a computer while its presence stream is open and while it gets a reply', async () => {
    let finishReply = () => {}
    const enginePort = await standIn((_request, response) => {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.write('data: {"choices":[{"delta":{"content":"Hi"}}]}\n\n')
      finishReply = () => response.end('data: [DONE]\n\n')
    })
    const engine: EngineState = {
      phase: 'ready',
      target: { model: modelInfo(), adapter: null },
      api: {
        baseUrl: `http://127.0.0.1:${enginePort}/v1`,
        modelId: 'example',
        port: enginePort,
        usingFallbackPort: false,
      },
      loadSeconds: 1,
      memoryBytes: null,
      contextBytesPerToken: null,
      acceptsImages: false,
      contextSize: null,
    }
    const sharing = new NetworkShare({
      port: 0,
      engine: () => engine,
      key: () => KEY,
      describeFailure: (error) => ({ message: String(error) }),
      onState: () => {},
    })
    await sharing.start()
    const state = sharing.getState()
    if (state.phase !== 'on') throw new Error('sharing did not start')
    const url = `http://127.0.0.1:${state.port}`
    const clients = () => {
      const current = sharing.getState()
      return current.phase === 'on' ? current.clients : []
    }
    const studio = {
      authorization: `Bearer ${KEY}`,
      'user-agent': 'MonstarXStudio/0.3.0',
      'x-monstarx-name': encodeURIComponent('Studio Mac'),
    }

    // The stream needs the key, like everything else.
    expect((await fetch(`${url}${PRESENCE_PATH}`)).status).toBe(401)

    const connection = new AbortController()
    const stream = await fetch(`${url}${PRESENCE_PATH}`, {
      headers: studio,
      signal: connection.signal,
    })
    expect(stream.status).toBe(200)
    await expect
      .poll(clients)
      .toMatchObject([
        { address: '127.0.0.1', name: 'Studio Mac', app: 'MonstarX Studio', present: true },
      ])

    const reply = await fetch(`${url}/v1/chat/completions`, {
      method: 'POST',
      headers: { ...studio, 'content-type': 'application/json' },
      body: '{"messages":[]}',
    })
    await expect.poll(() => clients()[0]?.replying).toBe(1)
    finishReply()
    await reply.text()
    await expect.poll(() => clients()[0]?.replying).toBe(0)

    connection.abort()
    await expect.poll(() => clients()[0]?.present).toBe(false)
    await sharing.stop()
    expect(sharing.getState()).toEqual({ phase: 'off' })
  })
})

describe('presence', () => {
  it('holds a stream open with the key while connected, and closes it on leaving', async () => {
    const opened: IncomingMessage[] = []
    let closed = 0
    const port = await standIn((request, response) => {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.write(': connected\n\n')
      opened.push(request)
      response.on('close', () => {
        closed += 1
      })
    })
    const presence = new Presence()
    presence.join(`http://127.0.0.1:${port}/v1`, 'the-key')
    await expect.poll(() => opened.length).toBe(1)
    expect(new URL(opened[0]?.url ?? '', 'http://x').pathname).toBe(PRESENCE_PATH)
    expect(opened[0]?.headers.authorization).toBe('Bearer the-key')
    expect(opened[0]?.headers['user-agent']).toMatch(/^MonstarXStudio\b/)

    // Joining the same server again changes nothing.
    presence.join(`http://127.0.0.1:${port}/v1`, 'the-key')
    presence.leave()
    await expect.poll(() => closed).toBe(1)
    expect(opened).toHaveLength(1)
  })

  it('opens a dropped stream again, and gives up on a server without one', async () => {
    let dropped = 0
    const dropping = await standIn((_request, response) => {
      dropped += 1
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.end()
    })
    const presence = new Presence(10)
    presence.join(`http://127.0.0.1:${dropping}/v1`, 'key')
    await expect.poll(() => dropped).toBeGreaterThanOrEqual(3)
    presence.leave()

    let asked = 0
    const older = await standIn((_request, response) => {
      asked += 1
      json(response, { error: 'not found' }, 404)
    })
    presence.join(`http://127.0.0.1:${older}/v1`, 'key')
    await expect.poll(() => asked).toBe(1)
    await new Promise((resolve) => setTimeout(resolve, 100))
    expect(asked).toBe(1)
    presence.leave()
  })
})
