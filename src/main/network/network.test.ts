import { readFile } from 'node:fs/promises'
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'
import { modelInfo } from '@shared/testing'
import type { EngineState, ShareState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { temporaryFolder } from '../testing'
import { AccessKeys, keysMatch, makeShareKey, normalizeShareKey } from './keys'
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
import { NetworkShare } from './share'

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
  it('tell LM Studio by its own API, with context sizes and image models', async () => {
    const port = await standIn(
      routes({
        '/v1/models': { data: [{ id: 'qwen3-vl' }, { id: 'nomic-embed' }, { id: 'phi-4' }] },
        '/api/v0/models': {
          data: [
            { id: 'qwen3-vl', type: 'vlm', max_context_length: 262_144 },
            { id: 'nomic-embed', type: 'embeddings' },
            { id: 'phi-4', type: 'llm', max_context_length: 16_384 },
          ],
        },
      }),
    )
    const server = await probeAt(at(port), null)
    expect(server.kind).toBe('lmstudio')
    expect(server.models).toEqual([
      { id: 'qwen3-vl', name: 'qwen3-vl', contextWindow: 262_144, acceptsImages: true, peer: null },
      { id: 'phi-4', name: 'phi-4', contextWindow: 16_384, acceptsImages: false, peer: null },
    ])
  })

  it('tell Ollama by its version, and ask it about a model once chosen', async () => {
    const port = await standIn((request, response, body) => {
      const path = new URL(request.url ?? '/', 'http://x').pathname
      if (path === '/v1/models') json(response, { data: [{ id: 'gemma3:4b' }] })
      else if (path === '/api/version') json(response, { version: '0.13.0' })
      else if (path === '/api/show' && JSON.parse(body).model === 'gemma3:4b') {
        json(response, {
          capabilities: ['completion', 'vision'],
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
