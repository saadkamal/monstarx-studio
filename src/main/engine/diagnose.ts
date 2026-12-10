/**
 * Turns an engine failure into plain words.
 *
 * The engine's own message is always kept as `details`; the patterns below
 * only add an explanation and a next step for failures we recognise.
 */

import { t } from '@shared/i18n'
import type { AppError } from '@shared/types'

interface KnownFailure {
  pattern: RegExp
  explain: (match: RegExpExecArray) => Pick<AppError, 'message' | 'hint'>
}

const KNOWN_FAILURES: KnownFailure[] = [
  {
    pattern: /Port (\d+) was taken by another app/,
    explain: (match) => ({
      message: t('engine.error.portTaken.message', { port: match[1] ?? '' }),
      hint: t('engine.error.portTaken.hint'),
    }),
  },
  {
    pattern: /Model type (\S+) not supported/i,
    explain: (match) => ({
      message: t('engine.error.unsupportedArchitecture.message', {
        architecture: match[1] ?? '',
      }),
      hint: t('engine.error.unsupportedArchitecture.hint'),
    }),
  },
  {
    pattern:
      /out of memory|insufficient memory|MemoryError|kIOGPUCommandBufferCallbackErrorOutOfMemory/i,
    explain: () => ({
      message: t('engine.error.outOfMemory.message'),
      hint: t('engine.error.outOfMemory.hint'),
    }),
  },
  {
    pattern: /No safetensors found|config\.json.*(not found|No such file)|FileNotFoundError/i,
    explain: () => ({
      message: t('engine.error.missingFiles.message'),
      hint: t('engine.error.missingFiles.hint'),
    }),
  },
  {
    pattern:
      /Received \d+ axes for array with \d+ dimensions|Unsupported .* format|Missing \d+ parameters|Received \d+ parameters not in model/i,
    explain: () => ({
      message: t('engine.error.unreadableModel.message'),
      hint: t('engine.error.unreadableModel.hint'),
    }),
  },
]

const DETAIL_LINES = 40

export function explainLoadFailure(engineError: string | null, log: string[]): AppError {
  const details = [engineError, ...log.slice(-DETAIL_LINES)].filter(Boolean).join('\n')
  for (const failure of KNOWN_FAILURES) {
    const match = failure.pattern.exec(details)
    if (match) return { ...failure.explain(match), details }
  }
  return {
    message: t('engine.error.loadFailed.message'),
    hint: t('engine.error.loadFailed.hint'),
    details,
  }
}

export function explainCrash(log: string[]): AppError {
  const details = log.slice(-DETAIL_LINES).join('\n')
  const outOfMemory = KNOWN_FAILURES.find((failure) => failure.pattern.test('out of memory'))
  if (outOfMemory?.pattern.test(details)) {
    return {
      message: t('engine.error.crashedOutOfMemory.message'),
      hint: t('engine.error.crashedOutOfMemory.hint'),
      details,
    }
  }
  return {
    message: t('engine.error.crashed.message'),
    hint: t('engine.error.crashed.hint'),
    details,
  }
}
