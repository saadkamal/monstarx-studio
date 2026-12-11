import { describe, expect, it } from 'vitest'
import { describeClientStatus, describeConnections, isClientActive } from './connections'
import { formatBytes, formatCount, formatSeconds, formatTimeAgo, formatTokensShort } from './format'
import { yourModels } from './models'
import {
  contextLengthOptions,
  defaultParams,
  fitThinkingLimit,
  reconcileParams,
  replyLengthOptions,
  thinkingLimitOptions,
} from './params'
import {
  defaultReasoning,
  effortLabel,
  normalizeEfforts,
  reconcileReasoning,
  templateArguments,
  thinkingBudget,
} from './reasoning'
import { modelInfo, recentModel } from './testing'
import type { LibraryModel, ReasoningSupport } from './types'

describe('formatBytes', () => {
  it('uses decimal units, as Finder does', () => {
    expect(formatBytes(32_135_506_387)).toBe('32.1 GB')
    expect(formatBytes(335_380_496)).toBe('335 MB')
    expect(formatBytes(1500)).toBe('1.5 KB')
    expect(formatBytes(999)).toBe('999 B')
    expect(formatBytes(0)).toBe('0 B')
  })
})

describe('formatTokensShort', () => {
  it('shortens ordinary counts to one decimal', () => {
    expect(formatTokensShort(241)).toBe('241')
    expect(formatTokensShort(2140)).toBe('2.1k')
    expect(formatTokensShort(12_000)).toBe('12k')
    expect(formatTokensShort(1_500_000)).toBe('1.5M')
  })

  it('reads context sizes the way people say them', () => {
    expect(formatTokensShort(4096)).toBe('4k')
    expect(formatTokensShort(8192)).toBe('8k')
    expect(formatTokensShort(40_960)).toBe('40k')
    expect(formatTokensShort(1_048_576)).toBe('1M')
  })
})

describe('formatSeconds and formatCount', () => {
  it('keeps precision where it matters', () => {
    expect(formatSeconds(0.42)).toBe('0.42 s')
    expect(formatSeconds(6.4)).toBe('6.4 s')
    expect(formatSeconds(6)).toBe('6 s')
    expect(formatSeconds(42.3)).toBe('42 s')
    expect(formatSeconds(72)).toBe('1 min 12 s')
    expect(formatSeconds(120)).toBe('2 min')
    expect(formatCount(16_384)).toBe('16,384')
  })
})

const QWEN4: ReasoningSupport = { canDisable: true, efforts: ['low', 'high', 'xhigh'] }
const SWITCH_ONLY: ReasoningSupport = { canDisable: true, efforts: [] }
const EFFORT_ONLY: ReasoningSupport = { canDisable: false, efforts: ['low', 'medium', 'high'] }

describe('reasoning', () => {
  it('orders effort levels weakest first and drops "off"', () => {
    expect(normalizeEfforts(['xhigh', 'high', 'low', 'off', 'high'])).toEqual([
      'low',
      'high',
      'xhigh',
    ])
    expect(normalizeEfforts(['custom', 'low'])).toEqual(['low', 'custom'])
  })

  it('defaults to thinking on, at high when the model has it', () => {
    expect(defaultReasoning(null)).toEqual({ enabled: false, effort: null })
    expect(defaultReasoning(QWEN4)).toEqual({ enabled: true, effort: 'high' })
    expect(defaultReasoning({ canDisable: true, efforts: ['low', 'medium'] }).effort).toBe('medium')
    expect(defaultReasoning(SWITCH_ONLY)).toEqual({ enabled: true, effort: null })
  })

  it('repairs a saved choice the model no longer supports', () => {
    expect(reconcileReasoning(QWEN4, { enabled: true, effort: 'medium' }).effort).toBe('high')
    expect(reconcileReasoning(EFFORT_ONLY, { enabled: false, effort: 'low' })).toEqual({
      enabled: true,
      effort: 'low',
    })
  })

  it('clears the effort level when thinking is off', () => {
    // Qwen4's template raises an error when the two disagree, and the engine
    // merges each request over the defaults it was started with.
    expect(templateArguments(QWEN4, { enabled: false, effort: 'high' })).toEqual({
      enable_thinking: false,
      reasoning_effort: null,
    })
    expect(templateArguments(QWEN4, { enabled: true, effort: 'xhigh' })).toEqual({
      enable_thinking: true,
      reasoning_effort: 'xhigh',
    })
  })

  it('sends only what the template reads', () => {
    expect(templateArguments(null, { enabled: true, effort: 'high' })).toEqual({})
    expect(templateArguments(SWITCH_ONLY, { enabled: true, effort: null })).toEqual({
      enable_thinking: true,
    })
    expect(templateArguments(EFFORT_ONLY, { enabled: true, effort: 'medium' })).toEqual({
      reasoning_effort: 'medium',
    })
  })

  it('labels effort levels in plain words', () => {
    expect(effortLabel('xhigh')).toBe('Extra high')
    expect(effortLabel('custom')).toBe('Custom')
  })

  it('enforces a thinking limit only while thinking is on', () => {
    const on = { enabled: true, effort: 'high' }
    expect(thinkingBudget(QWEN4, { reasoning: on, thinkingLimit: 2048 })).toBe(2048)
    expect(thinkingBudget(QWEN4, { reasoning: on, thinkingLimit: null })).toBe(0)
    expect(
      thinkingBudget(QWEN4, { reasoning: { ...on, enabled: false }, thinkingLimit: 2048 }),
    ).toBe(0)
    // A model that cannot think has nothing to limit.
    expect(thinkingBudget(null, { reasoning: on, thinkingLimit: 2048 })).toBe(0)
    // One that always thinks is limited even if the saved choice says off.
    expect(
      thinkingBudget(EFFORT_ONLY, { reasoning: { ...on, enabled: false }, thinkingLimit: 512 }),
    ).toBe(512)
  })
})

describe('generation settings', () => {
  it('start from the model: its sampling, a moderate context, thinking on', () => {
    const model = modelInfo({
      sampling: { temperature: 0.6, topP: 0.9 },
      capabilities: { reasoning: QWEN4, tools: false, vision: false },
    })
    expect(defaultParams(model)).toEqual({
      reasoning: { enabled: true, effort: 'high' },
      contextLength: 16_384,
      replyLength: 8192,
      thinkingLimit: null,
      temperature: 0.6,
      topP: 0.9,
      systemPrompt: '',
    })
  })

  it('offer thinking limits that leave room for the answer', () => {
    expect(thinkingLimitOptions(8192)).toEqual([256, 512, 1024, 2048, 4096])
    expect(thinkingLimitOptions(256)).toEqual([])
  })

  it('keep a thinking limit below the reply length', () => {
    expect(fitThinkingLimit(null, 8192)).toBeNull()
    expect(fitThinkingLimit(2048, 8192)).toBe(2048)
    // A limit the reply no longer has room for drops to the largest that fits.
    expect(fitThinkingLimit(4096, 2048)).toBe(1024)
    expect(fitThinkingLimit(8192, 8192)).toBe(4096)
    expect(fitThinkingLimit(4096, 256)).toBeNull()
    expect(fitThinkingLimit(100, 8192)).toBeNull()
    const model = modelInfo()
    expect(reconcileParams(model, { replyLength: 1024, thinkingLimit: 4096 }).thinkingLimit).toBe(
      512,
    )
  })

  it('never exceed what the model was built for', () => {
    const small = modelInfo({ contextWindow: 4096 })
    expect(defaultParams(small).contextLength).toBe(4096)
    expect(defaultParams(small).replyLength).toBe(2048)
    expect(reconcileParams(small, { contextLength: 32_768 }).contextLength).toBe(4096)
  })

  it('pull saved values back into range', () => {
    const params = reconcileParams(modelInfo(), {
      contextLength: 8192,
      replyLength: 50_000,
      temperature: 9,
      topP: -1,
    })
    expect(params).toMatchObject({ replyLength: 8192, temperature: 2, topP: 0 })
  })

  it('offer context sizes up to the model limit', () => {
    expect(contextLengthOptions(40_960)).toEqual([
      4096, 6144, 8192, 12_288, 16_384, 24_576, 32_768, 40_960,
    ])
    expect(contextLengthOptions(2048)).toEqual([2048])
    expect(contextLengthOptions(null).at(-1)).toBe(262_144)
    // A model built for a million tokens is offered all of them.
    expect(contextLengthOptions(1_048_576).slice(-3)).toEqual([524_288, 786_432, 1_048_576])
  })

  it('offer reply lengths that fit in the context', () => {
    expect(replyLengthOptions(4096)).toEqual([256, 512, 1024, 2048, 4096])
    expect(replyLengthOptions(1_048_576).at(-1)).toBe(131_072)
    expect(replyLengthOptions(100)).toEqual([100])
  })
})

function inFolder(path: string, name: string, catalogId: string | null = null): LibraryModel {
  return { path, name, sizeBytes: 5e9, catalogId }
}

describe('yourModels', () => {
  it('lists recent models first, then the rest of the models folder', () => {
    const rows = yourModels(
      [recentModel('/Models/b'), recentModel('/elsewhere/c')],
      [inFolder('/Models/a', 'A'), inFolder('/Models/b', 'B from the list', 'b')],
    )
    expect(rows.map((row) => [row.name, row.inModelsFolder])).toEqual([
      ['B from the list', true],
      ['c', false],
      ['A', true],
    ])
  })

  it('keeps a model and the same model with an adapter as two rows, deletable only alone', () => {
    const rows = yourModels([recentModel('/Models/b', '/adapters/x')], [inFolder('/Models/b', 'B')])
    expect(rows.map((row) => [row.adapterPath, row.inModelsFolder])).toEqual([
      ['/adapters/x', false],
      [null, true],
    ])
  })
})

describe('connections', () => {
  const client = {
    address: '192.168.1.40',
    name: null,
    app: 'curl',
    present: false,
    replying: 0,
    lastSeenAt: 1_000_000,
  }

  it('count computers in words', () => {
    expect(describeConnections(0)).toBe('No computers connected')
    expect(describeConnections(1)).toBe('1 computer connected')
    expect(describeConnections(3)).toBe('3 computers connected')
  })

  it('say what a computer is doing', () => {
    expect(describeClientStatus({ ...client, replying: 1, present: true }, 1_000_000)).toBe(
      'Writing a reply',
    )
    expect(describeClientStatus({ ...client, present: true }, 9_000_000)).toBe('Connected')
    expect(describeClientStatus(client, 1_030_000)).toBe('Active now')
    expect(describeClientStatus(client, 1_180_000)).toBe('Last request 3 minutes ago')
    expect(isClientActive(client, 1_030_000)).toBe(true)
    expect(isClientActive(client, 1_180_000)).toBe(false)
  })

  it('say how long ago, in the language of the app', () => {
    expect(formatTimeAgo(30)).toBe('30 seconds ago')
    expect(formatTimeAgo(60)).toBe('1 minute ago')
    expect(formatTimeAgo(7200)).toBe('2 hours ago')
  })
})
