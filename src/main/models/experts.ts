/**
 * Which Memory Saver presets a mixture-of-experts model can run with.
 *
 * Memory Saver keeps everything but a model's experts in memory and reads the
 * experts from the SSD as they are needed. So a preset has room for a model
 * when the rest of it fits, with a share of the experts and a conversation.
 */

import type { MemorySaverPreset } from '@shared/types'
import type { TensorEntry } from './safetensors'

/** Where mlx-lm keeps a layer's experts: one matrix for each, stacked into one tensor. */
const EXPERTS = /\.(switch_mlp|switch_glu|experts)\.\w+\.(weight|scales|biases|bias|global_scale)$/
/** Weights only images and sound need, read when a message has some. */
const MEDIA = /vision|visual|audio|image|multi_modal/
const DTYPE_BYTES: Record<string, number> = {
  F64: 8,
  I64: 8,
  U64: 8,
  F32: 4,
  I32: 4,
  U32: 4,
  F16: 2,
  BF16: 2,
  I16: 2,
  U16: 2,
  I8: 1,
  U8: 1,
  BOOL: 1,
}
const PRESETS: readonly MemorySaverPreset[] = [10, 5]
/** What the engine itself, a prompt step and a chat of a few thousand tokens take. */
const WORKING_BYTES = 1.5e9
/** With fewer experts in memory than this, every layer would wait for the SSD. */
const SMALLEST_SHARE = 0.03

/** Empty for a model without experts, and null when no preset has room for one that has them. */
export function saverPresets(
  headers: Iterable<ReadonlyMap<string, TensorEntry>>,
): MemorySaverPreset[] | null {
  let experts = 0
  let rest = 0
  for (const tensors of headers) {
    for (const [name, { dtype, shape }] of tensors) {
      const bytes = shape.reduce((size, dim) => size * dim, DTYPE_BYTES[dtype] ?? 8)
      if (EXPERTS.test(name)) experts += bytes
      else if (!MEDIA.test(name)) rest += bytes
    }
  }
  if (experts === 0) return []
  const needed = rest + experts * SMALLEST_SHARE + WORKING_BYTES
  const presets = PRESETS.filter((gb) => needed <= gb * 1e9)
  return presets.length > 0 ? presets : null
}
