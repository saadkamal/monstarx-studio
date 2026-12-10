/** Short descriptions of models for the interface. */

import { getLocale, t } from '@shared/i18n'
import type { LoadTarget, ModelInfo } from '@shared/types'

/** "MLX · 4-bit", or "MLX · 4-bit, some layers 8-bit" for a mixed-precision build. */
export function describeModelFormat(model: ModelInfo): string {
  const format =
    model.format === 'mlx' ? 'MLX' : model.format === 'gguf' ? 'GGUF' : t('modelFormat.unknown')
  if (model.format !== 'mlx') return format
  const { quantization } = model
  if (!quantization) return `${format} · ${t('modelFormat.fullPrecision')}`
  const { bits } = quantization
  const others = quantization.otherBits.map((other) => t('modelFormat.bits', { bits: other }))
  const precision =
    others.length > 0
      ? t('modelFormat.mixedBits', { bits, others: joinList(others) })
      : t('modelFormat.bits', { bits })
  return `${format} · ${precision}`
}

/** "6-bit and 8-bit", joined the way the app's language joins a list. */
function joinList(items: string[]): string {
  return new Intl.ListFormat(getLocale(), { type: 'conjunction' }).format(items)
}

/** "Qwen4-35B-A3B-4bit + abliterated-v1". */
export function describeTarget(target: LoadTarget): string {
  return target.adapter ? `${target.model.name} + ${target.adapter.name}` : target.model.name
}

/** Shortens a path under the home folder to start with `~`. */
export function tildePath(path: string, home: string): string {
  return home && path.startsWith(home) ? `~${path.slice(home.length)}` : path
}
