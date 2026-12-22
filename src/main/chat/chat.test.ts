import { createServer, type Server, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { generationParams, modelInfo } from '@shared/testing'
import type { ChatStreamEvent, EngineState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { buildCompletionBody, type CompletionBody } from './request'
import { ChatService, parseChunk, ReplyStreams } from './service'
import { createSseParser, type SseMessage } from './sse'

describe('server-sent events', () => {
  const parse = (chunks: string[]) => {
    const messages: SseMessage[] = []
    const parser = createSseParser((message) => messages.push(message))
    for (const chunk of chunks) parser.push(chunk)
    return messages
  }

  it('parses messages that arrive split across chunks', () => {
    expect(parse(['data: {"a"', ':1}\n', '\ndata: [DONE]\n\n'])).toEqual([
      { kind: 'data', data: '{"a":1}' },
      { kind: 'data', data: '[DONE]' },
    ])
  })

  it('reads comments, multi-line data and Windows line endings', () => {
    expect(parse([': keepalive 512/4096\r\n\r\ndata: one\r\ndata:two\r\n\r\n'])).toEqual([
      { kind: 'comment', text: 'keepalive 512/4096' },
      { kind: 'data', data: 'one\ntwo' },
    ])
  })

  it('holds an unfinished message until the rest arrives', () => {
    expect(parse(['data: partial'])).toEqual([])
  })
})

describe('parseChunk', () => {
  it('reads content, reasoning, the finish reason and usage', () => {
    expect(
      parseChunk('{"choices":[{"delta":{"content":"Hi"},"finish_reason":null}]}'),
    ).toMatchObject({
      content: 'Hi',
      reasoning: '',
      finishReason: null,
      usage: null,
    })
    expect(parseChunk('{"choices":[{"delta":{"reasoning":"Hmm"}}]}')?.reasoning).toBe('Hmm')
    expect(parseChunk('{"choices":[{"delta":{"reasoning_content":"Hmm"}}]}')?.reasoning).toBe('Hmm')
    expect(parseChunk('{"choices":[{"delta":{},"finish_reason":"length"}]}')?.finishReason).toBe(
      'length',
    )
    expect(
      parseChunk(
        '{"choices":[],"usage":{"prompt_tokens":20,"completion_tokens":5,"prompt_tokens_details":{"cached_tokens":12}}}',
      )?.usage,
    ).toEqual({ promptTokens: 20, replyTokens: 5, cachedTokens: 12 })
    expect(parseChunk('not json')).toBeNull()
  })
})

/** This app's own engine, for a model that reads only text. */
const LOCAL = { images: false, extensions: true }

describe('buildCompletionBody', () => {
  const model = modelInfo({
    capabilities: { reasoning: { canDisable: true, efforts: [] }, tools: false, vision: false },
  })
  const messages = [{ role: 'user' as const, content: 'Hello' }]

  it('maps settings onto the request', () => {
    const params = generationParams({
      replyLength: 512,
      contextLength: 4096,
      temperature: 0.2,
      topP: 0.9,
    })
    expect(buildCompletionBody({ messages, params }, model, 'm', LOCAL)).toEqual({
      model: 'm',
      messages,
      stream: true,
      stream_options: { include_usage: true },
      max_tokens: 512,
      temperature: 0.2,
      top_p: 0.9,
      context_length: 4096,
      thinking_budget: 0,
      chat_template_kwargs: { enable_thinking: false },
    })
  })

  it('carries the thinking limit while thinking is on', () => {
    const thinking = generationParams({
      reasoning: { enabled: true, effort: null },
      replyLength: 8192,
      thinkingLimit: 2048,
    })
    expect(
      (buildCompletionBody({ messages, params: thinking }, model, 'm', LOCAL) as CompletionBody)
        .thinking_budget,
    ).toBe(2048)
    const off = { ...thinking, reasoning: { enabled: false, effort: null } }
    expect(
      (buildCompletionBody({ messages, params: off }, model, 'm', LOCAL) as CompletionBody)
        .thinking_budget,
    ).toBe(0)
  })

  it('puts a system prompt first, and leaves a blank one out', () => {
    const withPrompt = generationParams({ systemPrompt: '  Be brief.  ' })
    expect(
      buildCompletionBody({ messages, params: withPrompt }, model, 'm', LOCAL).messages[0],
    ).toEqual({
      role: 'system',
      content: 'Be brief.',
    })
    const blank = generationParams({ systemPrompt: '   ' })
    expect(buildCompletionBody({ messages, params: blank }, model, 'm', LOCAL).messages).toEqual(
      messages,
    )
  })

  it('sends images only to a model that reads them', () => {
    const picture = { type: 'image_url' as const, image_url: { url: 'data:image/png;base64,AAAA' } }
    const withImage = [
      {
        role: 'user' as const,
        content: [picture, { type: 'text' as const, text: 'What is this?' }],
      },
    ]
    const params = generationParams()
    expect(
      buildCompletionBody({ messages: withImage, params }, model, 'm', { ...LOCAL, images: true })
        .messages,
    ).toEqual(withImage)
    expect(
      buildCompletionBody({ messages: withImage, params }, model, 'm', LOCAL).messages,
    ).toEqual([{ role: 'user', content: 'What is this?' }])
  })

  it('sends other servers only the standard OpenAI fields', () => {
    const params = generationParams({ reasoning: { enabled: true, effort: null } })
    const body = buildCompletionBody({ messages, params, continueLast: true }, model, 'm', {
      images: false,
      extensions: false,
    })
    expect(Object.keys(body).sort()).toEqual([
      'max_tokens',
      'messages',
      'model',
      'stream',
      'stream_options',
      'temperature',
      'top_p',
    ])
  })

  it('asks the engine to continue the last message only when requested', () => {
    const params = generationParams()
    expect(buildCompletionBody({ messages, params }, model, 'm', LOCAL)).not.toHaveProperty(
      'continue_last_message',
    )
    expect(
      buildCompletionBody({ messages, params, continueLast: true }, model, 'm', LOCAL),
    ).toMatchObject({ continue_last_message: true })
  })
})

describe('ChatService', () => {
  let server: Server | null = null
  afterEach(() => {
    server?.closeAllConnections()
    server?.close()
  })

  /** Starts a stand-in engine and a service pointed at it. */
  async function setup(respond: (response: ServerResponse, body: Record<string, unknown>) => void) {
    server = createServer((request, response) => {
      let text = ''
      request.on('data', (chunk) => {
        text += chunk
      })
      request.on('end', () => respond(response, JSON.parse(text)))
    })
    await new Promise<void>((resolve) => server?.listen(0, '127.0.0.1', resolve))
    const { port } = server.address() as AddressInfo

    const events: ChatStreamEvent[] = []
    let finish: () => void = () => {}
    const finished = new Promise<void>((resolve) => {
      finish = resolve
    })
    const engine: EngineState = {
      phase: 'ready',
      target: { model: modelInfo(), adapter: null },
      api: {
        baseUrl: `http://127.0.0.1:${port}/v1`,
        modelId: 'model',
        port,
        usingFallbackPort: false,
      },
      loadSeconds: 1,
      memoryBytes: null,
      contextBytesPerToken: null,
      acceptsImages: false,
      contextSize: null,
    }
    const service = new ChatService({
      engineState: () => engine,
      serverKey: () => null,
      emit: (event) => {
        events.push(event)
        if (event.type === 'done' || event.type === 'error') finish()
      },
    })
    return { service, events, finished }
  }

  const request = {
    messages: [{ role: 'user' as const, content: 'Hi' }],
    params: generationParams(),
  }
  const sse = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`
  const delta = (fields: Record<string, string>) => sse({ choices: [{ delta: fields }] })

  it('streams a reply and measures it', async () => {
    const { service, events, finished } = await setup((response, body) => {
      expect(body).toMatchObject({ stream: true, model: 'model' })
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.write(': keepalive 10/40\n\n')
      response.write(delta({ reasoning: 'Thinking. ' }))
      response.write(delta({ content: 'Hello' }))
      response.write(delta({ content: ' there' }))
      response.write(sse({ choices: [{ delta: {}, finish_reason: 'stop' }] }))
      response.write(sse({ choices: [], usage: { prompt_tokens: 40, completion_tokens: 3 } }))
      response.end('data: [DONE]\n\n')
    })
    const streamId = service.start(request)
    await finished

    expect(events.every((event) => event.streamId === streamId)).toBe(true)
    expect(events.map((event) => event.type)).toEqual([
      'reading',
      'delta',
      'delta',
      'delta',
      'done',
    ])
    expect(events[0]).toMatchObject({ processed: 10, total: 40 })
    expect(events[1]).toMatchObject({ reasoning: 'Thinking. ', content: '' })
    expect(events.at(-1)).toMatchObject({
      type: 'done',
      finishReason: 'stop',
      stats: { promptTokens: 40, cachedTokens: 0, replyTokens: 3 },
    })
  })

  it('passes on a plain error from the engine', async () => {
    const { service, events, finished } = await setup((response) => {
      response.writeHead(404, { 'content-type': 'application/json' })
      response.end(JSON.stringify({ error: 'This conversation needs 9,000 tokens.' }))
    })
    service.start(request)
    await finished
    expect(events).toEqual([
      expect.objectContaining({
        type: 'error',
        error: { message: 'This conversation needs 9,000 tokens.' },
      }),
    ])
  })

  it('passes on an error that ends a reply the engine had begun', async () => {
    const { service, events, finished } = await setup((response) => {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.write(': keepalive 10/40\n\n')
      response.end(sse({ error: { message: 'Select more memory.' } }))
    })
    service.start(request)
    await finished
    expect(events.at(-1)).toMatchObject({
      type: 'error',
      error: { message: 'Select more memory.' },
    })
  })

  it('ends a stopped reply with what it measured so far', async () => {
    const { service, events, finished } = await setup((response) => {
      response.writeHead(200, { 'content-type': 'text/event-stream' })
      response.write(delta({ content: 'One' }))
      response.write(delta({ content: ' two' }))
      // The engine keeps generating until the app closes the connection.
    })
    const streamId = service.start(request)
    await expect.poll(() => events.length).toBe(2)
    service.stop(streamId)
    await finished
    expect(events.at(-1)).toMatchObject({
      type: 'done',
      finishReason: null,
      stats: { promptTokens: null, replyTokens: 2 },
    })
  })

  it('reports an engine that has gone away', async () => {
    const { service, events, finished } = await setup((response) => response.destroy())
    service.start(request)
    await finished
    expect(events.at(-1)).toMatchObject({
      type: 'error',
      error: { message: 'The engine stopped responding.' },
    })
  })

  it('refuses to start without a loaded model', async () => {
    const events: ChatStreamEvent[] = []
    const service = new ChatService({
      engineState: () => ({ phase: 'idle' }),
      serverKey: () => null,
      emit: (event) => events.push(event),
    })
    service.start(request)
    await expect.poll(() => events.length).toBe(1)
    expect(events[0]).toMatchObject({ type: 'error', error: { message: 'No model is loaded.' } })
  })
})

describe('hosted streams', () => {
  const run = async (wire: string) => {
    const events: ChatStreamEvent[] = []
    const streams = new ReplyStreams((e) => events.push(e))
    streams.startStream('hosted-1', async () => new Response(wire), 'openrouter')
    await expect.poll(() => events.at(-1)?.type).toMatch(/done|error/)
    return events
  }
  it('preserves partial text and reports inline provider errors and interrupted streams', async () => {
    const content = 'data: {"choices":[{"delta":{"content":"Partial"}}]}\n\n'
    const events = await run(`${content}data: {"error":{"message":"provider unavailable"}}\n\n`)
    expect(events.map((e) => e.type)).toEqual(['delta', 'error'])
    expect(events.at(-1)).toMatchObject({ error: { message: 'provider unavailable' } })
    expect((await run(content)).at(-1)?.type).toBe('error')
  })
  it('never counts network chunks as hosted tokens and preserves reported charges', async () => {
    const content = 'data: {"choices":[{"delta":{"content":"A whole sentence."}}]}\n\n'
    expect((await run(`${content}data: [DONE]\n\n`)).at(-1)).toMatchObject({
      type: 'done',
      stats: null,
    })
    const usage =
      'data: {"choices":[],"usage":{"prompt_tokens":8,"completion_tokens":4,"cost":0.000013}}\n\n'
    expect((await run(`${content + usage}data: [DONE]\n\n`)).at(-1)).toMatchObject({
      type: 'done',
      stats: { replyTokens: 4, promptTokens: 8, costUsd: 0.000013 },
    })
  })
  it('stops a waiting hosted request without cancelling a sibling stream', async () => {
    const events: ChatStreamEvent[] = []
    const streams = new ReplyStreams((e) => events.push(e))
    for (const id of ['first', 'second']) {
      streams.startStream(
        id,
        (signal) =>
          new Promise((_resolve, reject) =>
            signal.addEventListener('abort', () => reject(signal.reason)),
          ),
        'openrouter',
      )
    }
    streams.stop('second')
    await expect.poll(() => events.length).toBe(1)
    expect(events[0]).toMatchObject({ streamId: 'second', type: 'done', stopped: true })
    streams.stopAll()
    await expect.poll(() => events.length).toBe(2)
    expect(events[1]?.streamId).toBe('first')
  })
})
