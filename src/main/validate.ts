/**
 * Checks data that arrives from the interface.
 *
 * TypeScript types stop at the process boundary. The interface renders model
 * output and is treated as untrusted, so what it sends is rebuilt here from
 * known fields before the app core acts on it.
 */

import { IMAGE_DATA_URL } from '@shared/attachments'
import { reconcileParams } from '@shared/params'
import type {
  ChatRequest,
  ContentPart,
  EditableSettings,
  GenerationParams,
  LoadRequest,
  ModelInfo,
} from '@shared/types'
import { asRecord } from './files'

/** Well above any image the interface sends: it scales pictures down first. */
const MAX_IMAGE_URL_LENGTH = 32 * 1024 * 1024

export function toChatRequest(raw: unknown, model: ModelInfo): ChatRequest {
  const record = asRecord(raw)
  if (!Array.isArray(record.messages)) throw new Error('A chat request needs messages.')
  const messages = record.messages.map((entry): ChatRequest['messages'][number] => {
    const { role, content } = asRecord(entry)
    if (role === 'assistant' && typeof content === 'string') return { role, content }
    if (role === 'user') return { role, content: toContent(content) }
    throw new Error('A chat message needs a role and text.')
  })
  return {
    messages,
    params: toParams(record.params, model),
    continueLast: record.continueLast === true,
  }
}

/** A user message's content: text, or text and images in the OpenAI format. */
function toContent(raw: unknown): string | ContentPart[] {
  if (typeof raw === 'string') return raw
  if (!Array.isArray(raw)) throw new Error('A chat message needs a role and text.')
  return raw.map((entry): ContentPart => {
    const part = asRecord(entry)
    if (part.type === 'text' && typeof part.text === 'string') {
      return { type: 'text', text: part.text }
    }
    const url = asRecord(part.image_url).url
    // Only `data:` URLs: given any other, the engine would fetch it from the network itself.
    if (
      part.type === 'image_url' &&
      typeof url === 'string' &&
      url.length <= MAX_IMAGE_URL_LENGTH &&
      IMAGE_DATA_URL.test(url)
    ) {
      return { type: 'image_url', image_url: { url } }
    }
    throw new Error('A chat message can hold only text and images.')
  })
}

/** Long enough for any address or key a person types. */
const MAX_FIELD_LENGTH = 1000

function field(value: unknown, what: string): string {
  if (typeof value !== 'string' || value.length > MAX_FIELD_LENGTH) {
    throw new Error(`A network request needs ${what}.`)
  }
  return value
}

function optionalField(value: unknown): string | null {
  return typeof value === 'string' && value.length <= MAX_FIELD_LENGTH ? value : null
}

export function toProbeRequest(raw: unknown): { address: string; key: string | null } {
  const record = asRecord(raw)
  return { address: field(record.address, 'an address'), key: optionalField(record.key) }
}

export function toConnectRequest(raw: unknown): {
  baseUrl: string
  modelId: string
  key: string | null
} {
  const record = asRecord(raw)
  return {
    baseUrl: field(record.baseUrl, 'an address'),
    modelId: field(record.modelId, 'a model'),
    key: optionalField(record.key),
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
  if (record.memorySaverGB === 5 || record.memorySaverGB === 10)
    saved.memorySaverGB = record.memorySaverGB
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
  'greetOnLoad',
  'language',
  'acceptedDisclaimer',
  'menuBar',
  'startInMenuBar',
  'startupModel',
  'llamaBackend',
] as const

/** Keeps only the settings the interface is allowed to change. */
export function toSettingsPatch(raw: unknown): Partial<EditableSettings> {
  const record = asRecord(raw)
  return Object.fromEntries(
    EDITABLE_SETTINGS.filter((key) => key in record).map((key) => [key, record[key]]),
  )
}
