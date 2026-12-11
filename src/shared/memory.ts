/** Whether a model fits in this computer's GPU memory, for the model card and the download list. */

import type { MemoryFit } from './types'

/** Above this share of GPU memory a model leaves too little room for a conversation. */
const TIGHT_FIT = 0.85

export function memoryFit(
  sizeBytes: number,
  limitBytes: number | null,
): { fit: MemoryFit; limitBytes: number } | null {
  if (limitBytes === null || limitBytes <= 0 || sizeBytes <= 0) return null
  const share = sizeBytes / limitBytes
  const fit: MemoryFit = share > 1 ? 'too-large' : share > TIGHT_FIT ? 'tight' : 'fits'
  return { fit, limitBytes }
}
