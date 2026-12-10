/**
 * Turns an engine failure into plain words.
 *
 * The engine's own message is always kept as `details`; the patterns below
 * only add an explanation and a next step for failures we recognise.
 */

import type { AppError } from '@shared/types'

interface KnownFailure {
  pattern: RegExp
  explain: (match: RegExpExecArray) => Pick<AppError, 'message' | 'hint'>
}

const KNOWN_FAILURES: KnownFailure[] = [
  {
    pattern: /Port (\d+) was taken by another app/,
    explain: (match) => ({
      message: `Another app started using port ${match[1]} while the model was loading.`,
      hint: 'Load the model again, or pick another port in Settings.',
    }),
  },
  {
    pattern: /Model type (\S+) not supported/i,
    explain: (match) => ({
      message: `The engine cannot run the "${match[1]}" architecture.`,
      hint: 'A newer engine may support it. Check for an update in Settings.',
    }),
  },
  {
    pattern:
      /out of memory|insufficient memory|MemoryError|kIOGPUCommandBufferCallbackErrorOutOfMemory/i,
    explain: () => ({
      message: 'This computer ran out of memory while loading the model.',
      hint: 'Close other apps and try again, or use a smaller model.',
    }),
  },
  {
    pattern: /No safetensors found|config\.json.*(not found|No such file)|FileNotFoundError/i,
    explain: () => ({
      message: 'The model folder is missing files.',
      hint: 'Check that the download finished, then choose the folder again.',
    }),
  },
  {
    pattern:
      /Received \d+ axes for array with \d+ dimensions|Unsupported .* format|Missing \d+ parameters|Received \d+ parameters not in model/i,
    explain: () => ({
      message: 'The engine could not read this model.',
      hint: 'It was converted in a layout or for an engine version this one does not understand.',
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
    message: 'The model could not be loaded.',
    hint: 'The details show what the engine reported.',
    details,
  }
}

export function explainCrash(log: string[]): AppError {
  const details = log.slice(-DETAIL_LINES).join('\n')
  const outOfMemory = KNOWN_FAILURES.find((failure) => failure.pattern.test('out of memory'))
  if (outOfMemory?.pattern.test(details)) {
    return {
      message: 'The engine ran out of memory and stopped.',
      hint: 'Load the model again with a shorter context, or close other apps.',
      details,
    }
  }
  return {
    message: 'The engine stopped unexpectedly.',
    hint: 'Load the model again to continue.',
    details,
  }
}
