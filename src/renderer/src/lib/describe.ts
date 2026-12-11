/** Short descriptions of models for the interface. */

import { getLocale, t } from '@shared/i18n'
import type { ModelInfo, ServerKind } from '@shared/types'

/** The app a server runs. The names are the apps' own, so they are not translated. */
export function describeServerKind(kind: ServerKind): string {
  switch (kind) {
    case 'monstarx':
      return 'MonstarX Studio'
    case 'lmstudio':
      return 'LM Studio'
    case 'ollama':
      return 'Ollama'
    default:
      return t('network.otherServer')
  }
}

/**
 * "MLX · 4-bit", or "MLX · 4-bit, some layers 8-bit" for a mixed-precision
 * build, "GGUF · Q4_K_M", or "LM Studio · studio.local" for a model on
 * another computer.
 */
export function describeModelFormat(model: ModelInfo): string {
  if (model.remote) return `${describeServerKind(model.remote.kind)} · ${model.remote.host}`
  const format =
    model.format === 'mlx' ? 'MLX' : model.format === 'gguf' ? 'GGUF' : t('modelFormat.unknown')
  if (model.format === 'gguf' && model.quantization?.name) {
    return `${format} · ${model.quantization.name}`
  }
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

// The app core names models in the menu bar the same way.
export { describeTarget } from '@shared/models'

/** Shortens a path under the home folder to start with `~`. */
export function tildePath(path: string, home: string): string {
  return home && path.startsWith(home) ? `~${path.slice(home.length)}` : path
}
