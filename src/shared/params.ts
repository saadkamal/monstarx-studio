/** Defaults and limits for generation settings. */

import { defaultReasoning, reconcileReasoning } from './reasoning'
import type { GenerationParams, MemorySaverPreset, MemorySaverSettings, ModelInfo } from './types'

export const MIN_CONTEXT_LENGTH = 2048
export const DEFAULT_CONTEXT_LENGTH = 16_384
export const DEFAULT_REPLY_LENGTH = 8192
export const MIN_REPLY_LENGTH = 64

export function canReduceMemory(model: ModelInfo): boolean {
  return !model.remote && !model.missing && (model.format === 'mlx' || model.format === 'gguf')
}

/** The Memory Saver presets, the largest first. */
export const MEMORY_SAVER_PRESETS: readonly MemorySaverPreset[] = [15, 10, 5]

export function isMemorySaverPreset(value: unknown): value is MemorySaverPreset {
  return MEMORY_SAVER_PRESETS.some((gb) => gb === value)
}

/** Read one mode from saved settings or IPC. Keep existing SSD presets intact. */
export function memorySaverSettings(
  input: { memorySaverGB?: unknown; compactMemory?: unknown },
  model?: ModelInfo,
): MemorySaverSettings {
  if (model && !canReduceMemory(model)) return {}
  const gb = input.memorySaverGB
  if (isMemorySaverPreset(gb)) {
    return !model || model.memorySaverPresets?.includes(gb) ? { memorySaverGB: gb } : {}
  }
  return input.compactMemory === true ? { compactMemory: true } : {}
}

const SMALLEST_CONTEXT_OPTION = 4096
/** The largest context offered for a model that does not state its limit. */
const UNSTATED_CONTEXT_WINDOW = 262_144
const SMALLEST_REPLY_OPTION = 256
/** A reply longer than this is not a chat message any more. */
const LARGEST_REPLY_OPTION = 131_072

/**
 * Context sizes to offer: every power of two and the step halfway to the
 * next, up to exactly what the model supports.
 */
export function contextLengthOptions(contextWindow: number | null): number[] {
  const max = contextWindow ?? UNSTATED_CONTEXT_WINDOW
  const options: number[] = []
  for (let size = SMALLEST_CONTEXT_OPTION; size <= max; size *= 2) {
    options.push(size)
    if (size * 1.5 <= max) options.push(size * 1.5)
  }
  // A window that is not on a step, or is smaller than the first one.
  if (options.at(-1) !== max) options.push(max)
  return options
}

/** Reply lengths to offer: powers of two that fit in the context. */
export function replyLengthOptions(contextLength: number): number[] {
  const max = Math.min(contextLength, LARGEST_REPLY_OPTION)
  const options: number[] = []
  for (let size = SMALLEST_REPLY_OPTION; size <= max; size *= 2) options.push(size)
  return options.length > 0 ? options : [max]
}

const SMALLEST_THINKING_LIMIT = 256

/**
 * Thinking limits to offer: powers of two below the reply length, so a limit
 * always leaves room for the answer.
 */
export function thinkingLimitOptions(replyLength: number): number[] {
  const options: number[] = []
  for (let size = SMALLEST_THINKING_LIMIT; size < replyLength; size *= 2) options.push(size)
  return options
}

/** A thinking limit that fits the reply length: the same one, the largest that fits, or none. */
export function fitThinkingLimit(limit: number | null, replyLength: number): number | null {
  if (limit === null) return null
  if (limit < replyLength && limit >= SMALLEST_THINKING_LIMIT) return Math.round(limit)
  return thinkingLimitOptions(replyLength).findLast((option) => option <= limit) ?? null
}

/** What a model starts with: its own sampling settings and thinking on. */
export function defaultParams(model: ModelInfo): GenerationParams {
  const contextLength = Math.min(DEFAULT_CONTEXT_LENGTH, model.contextWindow ?? Infinity)
  return {
    reasoning: defaultReasoning(model.capabilities.reasoning),
    contextLength,
    replyLength: Math.min(DEFAULT_REPLY_LENGTH, Math.floor(contextLength / 2)),
    thinkingLimit: null,
    temperature: model.sampling.temperature ?? 0.7,
    topP: model.sampling.topP ?? 0.95,
    systemPrompt: '',
  }
}

/** Fits saved settings to a model: fills gaps and pulls values back into range. */
export function reconcileParams(
  model: ModelInfo,
  saved: Partial<GenerationParams> | undefined,
): GenerationParams {
  const defaults = defaultParams(model)
  const merged = { ...defaults, ...saved }
  const contextLength = clamp(
    Math.round(merged.contextLength),
    Math.min(MIN_CONTEXT_LENGTH, defaults.contextLength),
    model.contextWindow ?? Number.MAX_SAFE_INTEGER,
  )
  const replyLength = clamp(Math.round(merged.replyLength), MIN_REPLY_LENGTH, contextLength)
  return {
    ...memorySaverSettings(merged, model),
    reasoning: reconcileReasoning(model.capabilities.reasoning, merged.reasoning),
    contextLength,
    replyLength,
    thinkingLimit: fitThinkingLimit(merged.thinkingLimit, replyLength),
    temperature: clamp(merged.temperature, 0, 2),
    topP: clamp(merged.topP, 0, 1),
    systemPrompt: merged.systemPrompt,
  }
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
