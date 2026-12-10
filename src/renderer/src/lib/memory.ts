/** Estimates of what a long chat costs in memory on this computer. */

import type { EngineState } from '@shared/types'

export interface ContextMemory {
  /** Memory a chat uses once it fills the whole context. */
  neededBytes: number
  /** Memory left for chats with the model loaded, or null when the limit is unknown. */
  spareBytes: number | null
  fits: boolean
}

/**
 * What a context of `contextLength` tokens costs once a chat fills it.
 *
 * The engine measures the cost per token for the loaded model, so this holds
 * for any architecture. Returns null when the engine could not measure it.
 */
export function contextMemory(
  engine: Extract<EngineState, { phase: 'ready' }>,
  contextLength: number,
): ContextMemory | null {
  if (engine.contextBytesPerToken === null) return null
  const neededBytes = engine.contextBytesPerToken * contextLength
  const limitBytes = engine.target.model.memory?.limitBytes ?? null
  const spareBytes =
    limitBytes !== null && engine.memoryBytes !== null
      ? Math.max(limitBytes - engine.memoryBytes, 0)
      : null
  return { neededBytes, spareBytes, fits: spareBytes === null || neededBytes <= spareBytes }
}
