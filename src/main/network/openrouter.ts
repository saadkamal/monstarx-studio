import { rm } from 'node:fs/promises'
import { hostedCanUseTools } from '@shared/agent'
import { t } from '@shared/i18n'
import { hostedModel } from '@shared/openrouter'
import type { OpenRouterModel } from '@shared/types'
import type { ModelRoute } from '../agent/protocol'
import { openRouterRoute } from '../agent/route'
import { buildCompletionBody } from '../chat/request'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'
import { toChatRequest, toParams } from '../validate'
import type { SecretCodec } from './keys'

const API = 'https://openrouter.ai/api/v1'

function tokenPrice(value: unknown): number | null {
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN
  return Number.isFinite(number) && number >= 0 ? number * 1_000_000 : null
}

export function parseCatalogue(raw: unknown): OpenRouterModel[] {
  const rows = asRecord(raw).data
  if (!Array.isArray(rows)) throw new Error(t('router.catalogError'))
  return rows.flatMap((row) => {
    const {
      id,
      name,
      architecture,
      pricing,
      endpoints,
      supported_parameters,
      top_provider,
      context_length,
    } = asRecord(row)
    const { input_modalities: input, output_modalities: output } = asRecord(architecture)
    if (
      typeof id !== 'string' ||
      !id ||
      typeof name !== 'string' ||
      !Array.isArray(input) ||
      !input.includes('text') ||
      !Array.isArray(output) ||
      !output.includes('text') ||
      (Array.isArray(endpoints) && !endpoints.includes('/api/v1/chat/completions'))
    )
      return []
    const rates = asRecord(pricing)
    const inputPrice = tokenPrice(rates.prompt)
    const outputPrice = tokenPrice(rates.completion)
    return [
      {
        id,
        name,
        contextWindow: asNumber(context_length),
        maxReply: asNumber(asRecord(top_provider).max_completion_tokens),
        images: input.includes('image'),
        inputPrice,
        outputPrice,
        free:
          inputPrice === 0 &&
          outputPrice === 0 &&
          Object.values(rates).every((rate) => tokenPrice(rate) === 0),
        parameters: Array.isArray(supported_parameters)
          ? supported_parameters.filter((p): p is string => typeof p === 'string')
          : [],
      },
    ]
  })
}

/** This key has exactly one destination. Only encrypted bytes ever reach the disk. */
export class OpenRouter {
  private key: string | null = null
  private catalogue = new Map<string, OpenRouterModel>()
  private changes: Promise<void> = Promise.resolve()

  constructor(
    private readonly file: string,
    private readonly codec: SecretCodec,
  ) {}

  async load(): Promise<void> {
    const saved = asRecord(await readJsonFile(this.file)).sealed
    if (typeof saved !== 'string' || !this.codec.available()) return
    try {
      this.key = this.codec.decrypt(saved)
    } catch {
      /* a restored file may belong to another keychain */
    }
  }

  get connected(): boolean {
    return this.key !== null
  }

  private change(fn: () => Promise<void>): Promise<void> {
    const next = this.changes.then(fn)
    this.changes = next.catch(() => {})
    return next
  }

  connect(raw: string): Promise<void> {
    return this.change(async () => {
      const key = typeof raw === 'string' ? raw.trim() : ''
      if (!key || key.length > 1000 || /\s/.test(key))
        throw new Error(t('network.error.keyRefused'))
      if (!this.codec.available()) throw new Error(t('router.keyStorage'))
      await this.get('/key', key)
      await writeJsonFile(this.file, { sealed: this.codec.encrypt(key) })
      this.key = key
      this.catalogue.clear()
    })
  }

  disconnect(): Promise<void> {
    return this.change(async () => {
      await rm(this.file, { force: true })
      this.key = null
      this.catalogue.clear()
    })
  }

  private credential(): string {
    if (!this.key) throw new Error(t('router.needKey'))
    return this.key
  }

  private async get(path: string, key: string, signal?: AbortSignal): Promise<unknown> {
    const timeout = AbortSignal.timeout(20000)
    const response = await fetch(API + path, {
      headers: { Authorization: `Bearer ${key}` },
      redirect: 'error',
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
    if (!response.ok) {
      const detail = asRecord(asRecord(await response.json().catch(() => null)).error).message
      throw new Error(typeof detail === 'string' ? detail : `OpenRouter (HTTP ${response.status})`)
    }
    return response.json()
  }

  async models(signal?: AbortSignal): Promise<OpenRouterModel[]> {
    await this.changes
    const key = this.credential()
    const models = parseCatalogue(
      await this.get('/models/user?output_modalities=text&sort=most-popular', key, signal),
    )
    if (key !== this.key) throw new Error(t('router.needKey'))
    this.catalogue = new Map(models.map((model) => [model.id, model]))
    return models
  }

  private async select(id: string, signal?: AbortSignal): Promise<OpenRouterModel> {
    await this.changes
    if (!this.catalogue.has(id)) await this.models(signal)
    const selected = this.catalogue.get(id)
    if (!selected) throw new Error(t('router.unavailable'))
    return selected
  }

  /** What the agent's process needs to use a model itself, the key included. */
  async route(id: string, raw: unknown): Promise<ModelRoute> {
    const selected = await this.select(id)
    if (!hostedCanUseTools(selected)) throw new Error(t('agent.noTools', { model: selected.name }))
    return openRouterRoute(selected, API, this.credential(), toParams(raw, hostedModel(selected)))
  }

  async completion(id: string, raw: unknown, signal: AbortSignal): Promise<Response> {
    const selected = await this.select(id, signal)
    const model = hostedModel(selected)
    const request = toChatRequest(raw, model)
    const body = buildCompletionBody(request, model, id, {
      images: selected.images,
      extensions: false,
    })
    const { temperature, top_p, max_tokens, ...base } = body
    return fetch(`${API}/chat/completions`, {
      method: 'POST',
      redirect: 'error',
      signal,
      headers: { Authorization: `Bearer ${this.credential()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...base,
        max_tokens: Math.min(max_tokens, selected.maxReply ?? max_tokens),
        ...(selected.parameters.includes('temperature') ? { temperature } : {}),
        ...(selected.parameters.includes('top_p') ? { top_p } : {}),
      }),
    })
  }
}
