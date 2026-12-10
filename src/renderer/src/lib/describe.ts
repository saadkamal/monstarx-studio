/** Short descriptions of models for the interface. */

import type { LoadTarget, ModelInfo } from '@shared/types'

/** "MLX · 4-bit", or "MLX · 4-bit, some layers 8-bit" for a mixed-precision build. */
export function describeModelFormat(model: ModelInfo): string {
  const format = model.format === 'mlx' ? 'MLX' : model.format === 'gguf' ? 'GGUF' : 'Unknown'
  if (model.format !== 'mlx') return format
  const { quantization } = model
  if (!quantization) return `${format} · full precision`
  const others = quantization.otherBits.map((bits) => `${bits}-bit`).join(' and ')
  return others
    ? `${format} · ${quantization.bits}-bit, some layers ${others}`
    : `${format} · ${quantization.bits}-bit`
}

/** "Qwen4-35B-A3B-4bit + abliterated-v1". */
export function describeTarget(target: LoadTarget): string {
  return target.adapter ? `${target.model.name} + ${target.adapter.name}` : target.model.name
}

/** Shortens a path under the home folder to start with `~`. */
export function tildePath(path: string, home: string): string {
  return home && path.startsWith(home) ? `~${path.slice(home.length)}` : path
}
