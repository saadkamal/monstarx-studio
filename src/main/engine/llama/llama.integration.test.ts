/**
 * Loads a real GGUF model in a real llama-server through the engine manager,
 * and chats with it through the chat service, as the app does. It needs a
 * llama.cpp build and a small model, so it runs only when they are named:
 *
 *   MXS_LLAMA_SERVER=/path/to/llama-server MXS_LLAMA_MODEL=/path/to/model.gguf npx vitest run llama.integration
 *
 * A thinking model, such as Qwen3 0.6B, exercises the thinking limit too.
 */

import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { generationParams } from '@shared/testing'
import type { ChatStreamEvent, EngineState } from '@shared/types'
import { afterEach, describe, expect, it } from 'vitest'
import { ChatService } from '../../chat/service'
import { inspectModel } from '../../models/inspect'
import { EngineManager, type EngineSource } from '../manager'
import { LlamaLauncher } from './launch'

const serverPath = process.env.MXS_LLAMA_SERVER
const modelPath = process.env.MXS_LLAMA_MODEL

describe.skipIf(!serverPath || !modelPath)('llama.cpp with a real model', () => {
  const managers: EngineManager[] = []
  afterEach(() => {
    for (const manager of managers.splice(0)) manager.dispose()
  })

  async function load(contextLength = 4096) {
    const model = await inspectModel(modelPath as string, {
      formats: new Set(['gguf']),
      memoryLimitBytes: null,
      supportedArchitectures: null,
    })
    expect(model.issues).toEqual([])
    const source: EngineSource = {
      launcher: () =>
        new LlamaLauncher({
          serverPath: serverPath as string,
          backend: 'metal',
          settingsFolder: join(tmpdir(), 'monstarx-studio-llama-settings'),
        }),
      getState: () => ({ phase: 'missing' }),
      installOnDemand: false,
      install: async () => {},
    }
    const memory: (number | null)[] = []
    const manager = new EngineManager({
      preferredPort: () => 0,
      onState: () => {},
      onMemory: (bytes) => memory.push(bytes),
    })
    managers.push(manager)
    await manager.load({ model, adapter: null }, generationParams({ contextLength }), source)
    await expect
      .poll(() => manager.getState().phase, { timeout: 60_000, interval: 100 })
      .toBe('ready')
    return { manager, model, memory }
  }

  async function reply(manager: EngineManager, request: Parameters<ChatService['start']>[0]) {
    const events: ChatStreamEvent[] = []
    const chat = new ChatService({
      engineState: () => manager.getState(),
      emit: (event) => events.push(event),
      serverKey: () => null,
    })
    chat.start(request)
    await expect
      .poll(() => events.find((event) => event.type === 'done' || event.type === 'error'), {
        timeout: 60_000,
        interval: 50,
      })
      .toBeTruthy()
    const text = (kind: 'content' | 'reasoning') =>
      events.map((event) => (event.type === 'delta' ? event[kind] : '')).join('')
    return { events, content: text('content'), reasoning: text('reasoning') }
  }

  it('loads, measures its memory and answers', async () => {
    const { manager, model, memory } = await load()
    const state = manager.getState() as Extract<EngineState, { phase: 'ready' }>
    expect(state.contextSize).toBe(4096)
    expect(state.memoryBytes).toBeGreaterThan(0)
    expect(state.contextBytesPerToken).toBeGreaterThan(0)
    expect(memory.at(-1)).toBeGreaterThan(state.memoryBytes ?? 0)

    const params = generationParams({ contextLength: 4096, replyLength: 64 })
    const answer = await reply(manager, {
      messages: [{ role: 'user', content: 'Reply with the single word: hello' }],
      params: model.capabilities.reasoning
        ? { ...params, reasoning: { enabled: false, effort: null } }
        : params,
    })
    expect(answer.events.at(-1)).toMatchObject({ type: 'done' })
    expect(answer.content.toLowerCase()).toContain('hello')

    const models = (await (await fetch(`${state.api.baseUrl}/models`)).json()) as {
      data: { id: string }[]
    }
    expect(models.data[0]?.id).toBe(state.api.modelId)
  }, 120_000)

  it('ends thinking at the limit and then answers', async () => {
    const { manager, model } = await load()
    if (!model.capabilities.reasoning) return
    const answer = await reply(manager, {
      messages: [{ role: 'user', content: 'Explain in detail why the sky is blue.' }],
      params: generationParams({
        contextLength: 4096,
        replyLength: 160,
        thinkingLimit: 32,
        reasoning: { enabled: true, effort: null },
      }),
    })
    expect(answer.reasoning).toContain("I've reached my thinking limit")
    expect(answer.content.length).toBeGreaterThan(0)
  }, 120_000)

  it('leaves out the oldest turns that do not fit, and refuses one that never could', async () => {
    const { manager } = await load(2048)
    const filler = 'The quick brown fox jumps over the lazy dog. '.repeat(120)
    const params = generationParams({ contextLength: 1024, replyLength: 32 })
    const answer = await reply(manager, {
      messages: [
        { role: 'user', content: filler },
        { role: 'assistant', content: 'Noted.' },
        { role: 'user', content: 'Reply with the single word: ok' },
      ],
      params,
    })
    expect(answer.events.at(-1)).toMatchObject({ type: 'done' })
    const done = answer.events.at(-1) as Extract<ChatStreamEvent, { type: 'done' }>
    expect(done.stats?.promptTokens ?? 0).toBeLessThan(1024)

    const refused = await reply(manager, {
      messages: [{ role: 'user', content: filler.repeat(3) }],
      params,
    })
    expect(refused.events.at(-1)).toMatchObject({
      type: 'error',
      error: { message: expect.stringContaining('1,024') },
    })
  }, 120_000)

  it('continues a reply where it stopped', async () => {
    const { manager } = await load()
    const answer = await reply(manager, {
      messages: [
        { role: 'user', content: 'Write the numbers one to ten in words, separated by commas.' },
        { role: 'assistant', content: 'one, two, three, four' },
      ],
      params: generationParams({ replyLength: 40 }),
      continueLast: true,
    })
    expect(answer.content.startsWith(',')).toBe(true)
    expect(answer.content).toContain('five')
  }, 120_000)
})
