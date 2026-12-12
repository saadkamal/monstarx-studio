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

/**
 * MLX's and llama.cpp's words for the same failures. llama.cpp's come from
 * its log at load, such as `unknown model architecture: 'x'`.
 */
const KNOWN_FAILURES: KnownFailure[] = [
  {
    pattern: /Memory Saver needs .*free disk space|No space left on device/i,
    explain: () => ({ message: t('library.error.diskFull.message') }),
  },
  {
    pattern: /Memory Saver requires (?:the Qwen4|four-bit affine|a compatible)/i,
    explain: () => ({ message: t('memorySaver.incompatible') }),
  },
  {
    pattern:
      /Port (\d+) was taken by another app|couldn't bind HTTP server socket, hostname: \S+, port: (\d+)/,
    explain: (match) => ({
      message: t('engine.error.portTaken.message', { port: match[1] ?? match[2] ?? '' }),
      hint: t('engine.error.portTaken.hint'),
    }),
  },
  {
    pattern: /Model type (\S+) not supported|unknown model architecture: '([^']+)'/i,
    explain: (match) => ({
      message: t('engine.error.unsupportedArchitecture.message', {
        architecture: match[1] ?? match[2] ?? '',
      }),
      hint: t('engine.error.unsupportedArchitecture.hint'),
    }),
  },
  {
    pattern:
      /out of memory|insufficient memory|MemoryError|kIOGPUCommandBufferCallbackErrorOutOfMemory|ErrorOutOfDeviceMemory|Device memory allocation of size \d+ failed|failed to allocate|unable to allocate/i,
    explain: () => ({
      message: t('engine.error.outOfMemory.message'),
      hint: t('engine.error.outOfMemory.hint'),
    }),
  },
  {
    pattern: /mismatch between text model|failed to load multimodal model/i,
    explain: () => ({
      message: t('engine.error.projector.message'),
      hint: t('engine.error.projector.hint'),
    }),
  },
  {
    pattern: /LoRA arch mismatch|failed to (?:load|apply) lora adapter/i,
    explain: () => ({
      message: t('engine.error.adapter.message'),
      hint: t('engine.error.adapter.hint'),
    }),
  },
  {
    pattern:
      /No safetensors found|config\.json.*(not found|No such file)|FileNotFoundError|failed to open GGUF file/i,
    explain: () => ({
      message: t('engine.error.missingFiles.message'),
      hint: t('engine.error.missingFiles.hint'),
    }),
  },
  {
    pattern:
      /Received \d+ axes for array with \d+ dimensions|Unsupported .* format|Missing \d+ parameters|Received \d+ parameters not in model|invalid magic characters|data is not within the file bounds|failed to read tensor/i,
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
