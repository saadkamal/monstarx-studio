/**
 * Checks data that arrives from the interface.
 *
 * TypeScript types stop at the process boundary. The interface renders model
 * output and is treated as untrusted, so what it sends is rebuilt here from
 * known fields before the app core acts on it.
 */

import { reconcileParams } from '@shared/params'
import type {
  ChatRequest,
  EditableSettings,
  GenerationParams,
  LoadRequest,
  ModelInfo,
} from '@shared/types'
import { asRecord } from './files'

export function toChatRequest(raw: unknown, model: ModelInfo): ChatRequest {
  const record = asRecord(raw)
  if (!Array.isArray(record.messages)) throw new Error('A chat request needs messages.')
  const messages = record.messages.map((entry): ChatRequest['messages'][number] => {
    const { role, content } = asRecord(entry)
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') {
      throw new Error('A chat message needs a role and text.')
    }
    return { role, content }
  })
  return {
    messages,
    params: toParams(record.params, model),
    continueLast: record.continueLast === true,
  }
}

export function toLoadRequest(raw: unknown): Omit<LoadRequest, 'params'> & { params: unknown } {
  const record = asRecord(raw)
  if (typeof record.modelPath !== 'string') throw new Error('A load request needs a model folder.')
  return {
    modelPath: record.modelPath,
    adapterPath: typeof record.adapterPath === 'string' ? record.adapterPath : null,
    params: record.params,
  }
}

/** Fits requested settings to what the model supports. */
export function toParams(raw: unknown, model: ModelInfo): GenerationParams {
  const record = asRecord(raw)
  const reasoning = asRecord(record.reasoning)
  const saved: Partial<GenerationParams> = {}
  if (typeof reasoning.enabled === 'boolean') {
    saved.reasoning = {
      enabled: reasoning.enabled,
      effort: typeof reasoning.effort === 'string' ? reasoning.effort : null,
    }
  }
  for (const key of ['contextLength', 'replyLength', 'temperature', 'topP'] as const) {
    const value = record[key]
    if (typeof value === 'number' && Number.isFinite(value)) saved[key] = value
  }
  if (typeof record.systemPrompt === 'string') saved.systemPrompt = record.systemPrompt
  const { thinkingLimit } = record
  if (thinkingLimit === null) saved.thinkingLimit = null
  else if (
    typeof thinkingLimit === 'number' &&
    Number.isFinite(thinkingLimit) &&
    thinkingLimit > 0
  ) {
    saved.thinkingLimit = thinkingLimit
  }
  return reconcileParams(model, saved)
}

const EDITABLE_SETTINGS = [
  'theme',
  'apiPort',
  'modelParams',
  'sidebarOpen',
  'checkForUpdates',
  'language',
  'acceptedDisclaimer',
] as const

/** Keeps only the settings the interface is allowed to change. */
export function toSettingsPatch(raw: unknown): Partial<EditableSettings> {
  const record = asRecord(raw)
  return Object.fromEntries(
    EDITABLE_SETTINGS.filter((key) => key in record).map((key) => [key, record[key]]),
  )
}
