/** Whether a model fits in this computer's memory, for the model card and the download list. */

import type { MemoryFit } from './types'

/** Above this share of GPU memory a model leaves too little room for a conversation. */
const TIGHT_FIT = 0.85

/**
 * How a model of `sizeBytes` fits in `limitBytes` of GPU memory. llama.cpp
 * can also keep part of a model in system memory and run that part on the
 * processor; `spillBytes` is how much it can put there.
 */
export function memoryFit(
  sizeBytes: number,
  limitBytes: number | null,
  spillBytes = 0,
): { fit: MemoryFit; limitBytes: number } | null {
  if (limitBytes === null || limitBytes <= 0 || sizeBytes <= 0) return null
  const share = sizeBytes / limitBytes
  const fit: MemoryFit =
    share <= TIGHT_FIT
      ? 'fits'
      : share <= 1
        ? 'tight'
        : sizeBytes <= limitBytes + spillBytes
          ? 'partial'
          : 'too-large'
  return { fit, limitBytes }
}
