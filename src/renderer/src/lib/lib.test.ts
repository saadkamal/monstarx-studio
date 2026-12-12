import { modelInfo } from '@shared/testing'
import type { AssistantMessage, Chat, ChatSummary } from '@shared/types'
import { describe, expect, it } from 'vitest'
import {
  createAssistantMessage,
  createChat,
  createUserMessage,
  groupByDay,
  replaceMessage,
  titleFrom,
  tokensInContext,
  toRequestMessages,
  upsertSummary,
} from './chat'
import { describeModelFormat, describeTarget, tildePath } from './describe'
import { contextMemory } from './memory'

const reply = (fields: Partial<AssistantMessage>): AssistantMessage => ({
  ...createAssistantMessage(0),
  status: 'complete',
  ...fields,
})

describe('chat helpers', () => {
  it('name a chat after its first line', () => {
    expect(titleFrom('  What is   MLX?\nMore detail here.')).toBe('What is MLX?')
    expect(titleFrom('x'.repeat(80))).toHaveLength(60)
    expect(titleFrom('x'.repeat(80)).endsWith('…')).toBe(true)
    expect(titleFrom('   ')).toBe('New chat')
    expect(createChat('Hello there', 5)).toMatchObject({
      title: 'Hello there',
      createdAt: 5,
      messages: [],
    })
  })

  it('send the model its answers, not its thinking or its failures', () => {
    const messages = [
      createUserMessage('Question', 0),
      reply({ content: 'Answer', reasoning: 'private thoughts' }),
      createUserMessage('Again', 0),
      reply({ content: '', status: 'failed' }),
    ]
    expect(toRequestMessages(messages, false)).toEqual([
      { role: 'user', content: 'Question' },
      { role: 'assistant', content: 'Answer' },
      { role: 'user', content: 'Again' },
    ])
  })

  it('keeps only the selected model’s answers, excluding reasoning, in comparison follow-ups', () => {
    const turns = [
      createUserMessage('Compare', 0),
      reply({ lane: 'local', content: 'Private local answer' }),
      reply({ lane: 'openrouter', content: 'Hosted answer', reasoning: 'hidden' }),
      createUserMessage('Continue', 1),
    ]
    expect(toRequestMessages(turns, false, 'openrouter')).toEqual([
      { role: 'user', content: 'Compare' },
      { role: 'assistant', content: 'Hosted answer' },
      { role: 'user', content: 'Continue' },
    ])
    expect(toRequestMessages(turns, false, 'local')[1]?.content).toBe('Private local answer')
  })

  it('leave out a greeting, so the conversation starts with the user', () => {
    const messages = [
      reply({ content: 'Hello! I am a small model.', greeting: true }),
      createUserMessage('Question', 0),
    ]
    expect(toRequestMessages(messages, false)).toEqual([{ role: 'user', content: 'Question' }])
  })

  it('send attached documents ahead of the message, and images to a model that reads them', () => {
    const report = {
      kind: 'document' as const,
      name: 'Q3 "final".md',
      sizeBytes: 9,
      text: '# Q3\n',
    }
    const photo = {
      kind: 'image' as const,
      name: 'photo.jpg',
      sizeBytes: 9,
      dataUrl: 'data:image/jpeg;base64,AAAA',
      width: 2,
      height: 2,
    }
    const message = createUserMessage('Summarise it', 0, [report, photo])
    const text = '<file name="Q3 \'final\'.md">\n# Q3\n</file>\n\nSummarise it'
    expect(toRequestMessages([message], true)).toEqual([
      {
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: photo.dataUrl } },
          { type: 'text', text },
        ],
      },
    ])
    expect(toRequestMessages([message], false)).toEqual([{ role: 'user', content: text }])
    expect(createUserMessage('Plain', 0)).not.toHaveProperty('attachments')
  })

  it('count the context from the latest reply the engine measured', () => {
    const stats = { cachedTokens: 0, secondsToFirstToken: 0.1, tokensPerSecond: 50 }
    const messages = [
      createUserMessage('One', 0),
      reply({ stats: { ...stats, promptTokens: 100, replyTokens: 20 } }),
      createUserMessage('Two', 0),
      // A stopped reply has no prompt size, so the earlier measurement stands.
      reply({ status: 'stopped', stats: { ...stats, promptTokens: null, replyTokens: 7 } }),
    ]
    expect(tokensInContext(messages)).toBe(120)
    expect(tokensInContext([createUserMessage('One', 0)])).toBeNull()
  })

  it('replace a message and keep the list of chats in order', () => {
    const first = createUserMessage('Before', 0)
    const chat: Chat = { ...createChat('Before', 0), messages: [first] }
    const edited = replaceMessage(chat, { ...first, content: 'After' })
    expect(edited.messages[0]?.content).toBe('After')
    expect(chat.messages[0]?.content).toBe('Before')

    const others: ChatSummary[] = [
      { id: 'other', title: 'Other', updatedAt: 1 },
      { id: chat.id, title: 'Old title', updatedAt: 0 },
    ]
    expect(upsertSummary(others, chat).map((summary) => summary.id)).toEqual([chat.id, 'other'])
  })

  it('group chats by how recently they changed', () => {
    const now = new Date(2026, 11, 10, 15, 0)
    const at = (day: number, hour = 12) => new Date(2026, 11, day, hour).getTime()
    const summaries = [
      { id: 'a', title: '', updatedAt: at(10, 9) },
      { id: 'b', title: '', updatedAt: at(9, 23) },
      { id: 'c', title: '', updatedAt: at(5) },
      { id: 'd', title: '', updatedAt: at(1) - 40 * 24 * 3600 * 1000 },
    ]
    expect(groupByDay(summaries, now).map((group) => [group.label, group.chats.length])).toEqual([
      ['Today', 1],
      ['Yesterday', 1],
      ['Previous 7 days', 1],
      ['Older', 1],
    ])
  })
})

describe('descriptions', () => {
  it('describe a model format in a few words', () => {
    expect(describeModelFormat(modelInfo())).toBe('MLX · 4-bit')
    expect(describeModelFormat(modelInfo({ quantization: { bits: 4, otherBits: [8] } }))).toBe(
      'MLX · 4-bit, some layers 8-bit',
    )
    expect(describeModelFormat(modelInfo({ quantization: null }))).toBe('MLX · full precision')
    expect(describeModelFormat(modelInfo({ format: 'gguf' }))).toBe('GGUF')
  })

  it('name a model with its adapter, and shorten paths under home', () => {
    const model = modelInfo({ name: 'base' })
    const adapter = {
      path: '/a',
      name: 'tuned',
      kind: 'lora',
      rank: 4,
      targetCount: 1,
      sizeBytes: 1,
      issues: [],
    }
    expect(describeTarget({ model, adapter: null })).toBe('base')
    expect(describeTarget({ model, adapter })).toBe('base + tuned')
    expect(tildePath('/Users/me/models/x', '/Users/me')).toBe('~/models/x')
    expect(tildePath('/Volumes/disk/x', '/Users/me')).toBe('/Volumes/disk/x')
  })
})

describe('context memory', () => {
  const engine = (contextBytesPerToken: number | null, limitBytes: number | null) =>
    ({
      phase: 'ready',
      target: {
        model: modelInfo({ memory: limitBytes === null ? null : { fit: 'fits', limitBytes } }),
        adapter: null,
      },
      api: { baseUrl: '', modelId: '', port: 0, usingFallbackPort: false },
      loadSeconds: 1,
      memoryBytes: 32e9,
      contextBytesPerToken,
      acceptsImages: false,
      contextSize: null,
    }) as const

  it('compares what a full chat needs with what is left after the model', () => {
    // 20 KB per token, as measured for Qwen4-35B-A3B, on a Mac with 40 GB for the GPU.
    expect(contextMemory(engine(20_480, 40e9), 262_144)).toEqual({
      neededBytes: 20_480 * 262_144,
      spareBytes: 8e9,
      fits: true,
    })
    expect(contextMemory(engine(20_480, 40e9), 1_048_576)).toMatchObject({ fits: false })
  })

  it('says nothing it does not know', () => {
    expect(contextMemory(engine(null, 40e9), 8192)).toBeNull()
    expect(contextMemory(engine(20_480, null), 1_048_576)).toMatchObject({
      spareBytes: null,
      fits: true,
    })
  })
})
