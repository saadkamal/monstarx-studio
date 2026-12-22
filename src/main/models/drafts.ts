/**
 * Which models Memory Saver has a draft for: a small model that guesses the
 * next words, which the model itself then checks several at a time.
 */

import drafts from '../../../resources/engine/memory_saver/drafts.json'
import { asRecord } from '../files'

/** What the engine downloads the first time, or undefined for a model without a draft. */
export function draftBytes(
  architecture: string,
  config: Record<string, unknown>,
): number | undefined {
  const text = config.text_config ? asRecord(config.text_config) : config
  const draft = drafts.find(
    (one) =>
      one.architectures.includes(architecture) &&
      one.layers === text.num_hidden_layers &&
      one.hiddenSize === text.hidden_size &&
      one.vocabulary === text.vocab_size,
  )
  return draft && Object.values(draft.files).reduce((size, file) => size + file.bytes, 0)
}
