import { joinCommand } from '@shared/agent'
import type { AgentStep, AssistantMessage, ChatMessage } from '@shared/types'
import { describe, expect, it } from 'vitest'
import {
  agentHistory,
  endedWork,
  hasOpenChanges,
  mayHaveMissed,
  splitCommand,
  splitContent,
  withItems,
} from './agent'

const reply = (patch: Partial<AssistantMessage> = {}): AssistantMessage => ({
  id: 'r',
  role: 'assistant',
  content: '',
  reasoning: '',
  reasoningSeconds: null,
  createdAt: 0,
  status: 'complete',
  finishReason: 'stop',
  stats: null,
  error: null,
  ...patch,
})
const step = (path: string, patch: Partial<AgentStep> = {}): AgentStep => ({
  kind: 'step',
  id: path,
  step: 'write',
  subject: path,
  status: 'done',
  output: '',
  changes: [{ path, kind: 'created', added: 1, removed: 0, diff: '+x' }],
  seconds: 0,
  ...patch,
})

describe('a command line', () => {
  it('is split as a terminal does, and put back the same', () => {
    expect(splitCommand('npx -y  "@scope/some server" --name=\'a "b"\' ""')).toEqual([
      'npx',
      '-y',
      '@scope/some server',
      '--name=a "b"',
      '',
    ])
    expect(splitCommand('  ')).toEqual([])
    // Backslashes are part of Windows paths.
    expect(splitCommand('"C:\\Program Files\\x.exe" C:\\y')).toEqual([
      'C:\\Program Files\\x.exe',
      'C:\\y',
    ])
    for (const parts of [['a', 'b c'], ['it\'s "both"', ''], ["it's"], ['say "hi"']]) {
      expect(splitCommand(joinCommand(parts))).toEqual(parts)
    }
  })
})

describe('the conversation for the agent', () => {
  it('has what was said, and where the agent’s own record has more', () => {
    const messages: ChatMessage[] = [
      reply({ content: 'Hello!', greeting: true }),
      { id: 'u', role: 'user', content: 'Sort it', createdAt: 0 },
      reply({
        content: 'Done.',
        agent: {
          items: [{ kind: 'text', text: 'First I look.' }, step('a.txt')],
          leaf: 'leaf-1',
          changedFiles: 1,
          undone: true,
        },
      }),
      reply({ status: 'failed' }),
    ]
    expect(agentHistory(messages)).toEqual([
      { role: 'user', content: 'Sort it' },
      {
        role: 'assistant',
        content: 'First I look.\n\nDone.',
        leaf: 'leaf-1',
        undone: true,
      },
    ])
  })

  it('gives pictures apart, and only to a model that sees them', () => {
    const image = {
      kind: 'image' as const,
      name: 'a.png',
      sizeBytes: 1,
      mimeType: 'image/png' as const,
      dataUrl: 'data:image/png;base64,AAAA',
    }
    const message = {
      id: 'u',
      role: 'user' as const,
      content: 'Look',
      createdAt: 0,
      attachments: [image],
    }
    expect(splitContent(message as never, true)).toEqual({
      text: 'Look',
      images: ['data:image/png;base64,AAAA'],
    })
    expect(splitContent(message as never, false).images).toEqual([])
  })
})

describe('the steps of a reply', () => {
  it('take in what comes, and count the files that end up changed', () => {
    let message = withItems(reply({ content: 'Let me see.' }), {
      from: 0,
      items: [{ kind: 'text', text: 'Let me see.' }, step('a.txt', { status: 'running' })],
      settled: true,
    })
    expect(message.content).toBe('')
    expect(message.agent?.changedFiles).toBe(0)
    message = withItems(message, { from: 1, items: [step('a.txt'), step('b.txt')] })
    expect(message.agent?.items).toHaveLength(3)
    expect(message.agent?.changedFiles).toBe(2)
    const gone = step('a.txt', {
      step: 'delete',
      changes: [{ path: 'a.txt', kind: 'deleted', added: 0, removed: 1, diff: '-x' }],
    })
    expect(withItems(message, { from: 3, items: [gone] }).agent?.changedFiles).toBe(1)
  })

  it('leave changes open until they are undone', () => {
    const agent = { items: [], leaf: null, changedFiles: 1 }
    expect(hasOpenChanges(reply({ agent }))).toBe(true)
    expect(hasOpenChanges(reply({ agent: { ...agent, undone: true } }))).toBe(false)
    // It was tried. What is left is the user's own work, and need not hold anything up.
    expect(hasOpenChanges(reply({ agent: { ...agent, left: ['a.txt'] } }))).toBe(false)
    expect(hasOpenChanges(reply())).toBe(false)
  })

  it('do not go on once the reply has ended', () => {
    const items = [step('a.txt'), step('b.txt', { status: 'asking' })]
    const work = { items, leaf: null, changedFiles: 1 }
    expect(endedWork(work).items).toMatchObject([{ status: 'done' }, { status: 'stopped' }])
    const done = { ...work, items: [step('a.txt')] }
    expect(endedWork(done)).toBe(done)
  })

  it('may have missed a change only when one was made', () => {
    const work = { items: [step('a.txt', { step: 'read', changes: [] })], leaf: null }
    expect(mayHaveMissed({ ...work, changedFiles: 0, partial: true })).toBe(false)
    const ran = { ...work, items: [step('make', { step: 'command', changes: [] })] }
    expect(mayHaveMissed({ ...ran, changedFiles: 0, partial: true })).toBe(true)
    expect(mayHaveMissed({ ...ran, changedFiles: 0 })).toBe(false)
  })
})
