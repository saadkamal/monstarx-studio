import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { generationParams } from '@shared/testing'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { temporaryFolder } from '../testing'
import { OpenRouter, parseCatalogue } from './openrouter'

const entry = {
  id: 'vendor/model',
  name: 'Model',
  context_length: 64000,
  architecture: { input_modalities: ['text', 'image'], output_modalities: ['text'] },
  endpoints: ['/api/v1/chat/completions'],
  supported_parameters: ['temperature'],
  top_provider: { max_completion_tokens: 513 },
  pricing: { prompt: '0.000002', completion: '0.000006' },
}
const codec = {
  available: () => true,
  encrypt: (value: string) => Buffer.from(value).toString('base64'),
  decrypt: (value: string) => Buffer.from(value, 'base64').toString(),
}
afterEach(() => vi.unstubAllGlobals())

describe('OpenRouter catalogue and account', () => {
  it('offers text chat, preserves model IDs, converts token rates and treats variable pricing as unknown', () => {
    const models = parseCatalogue({
      data: [
        entry,
        { ...entry, id: 'free', pricing: { prompt: '0', completion: '0' } },
        { ...entry, id: 'flat', pricing: { prompt: '0', completion: '0', request: '0.1' } },
        { ...entry, id: 'dynamic', pricing: { prompt: '-1' } },
        { ...entry, endpoints: ['/api/v1/embeddings'] },
        { ...entry, architecture: { input_modalities: ['text'], output_modalities: ['image'] } },
      ],
    })
    expect(models.map((m) => m.id)).toEqual(['vendor/model', 'free', 'flat', 'dynamic'])
    expect(models[0]).toMatchObject({ inputPrice: 2, outputPrice: 6, images: true, free: false })
    expect(models[1]?.free).toBe(true)
    expect(models[2]?.free).toBe(false)
    expect(models[3]).toMatchObject({ inputPrice: null, outputPrice: null, free: false })
  })

  it('persists only a verified, sealed key and drops credentials and catalogue on disconnect', async () => {
    const file = join(await temporaryFolder(), 'key.json')
    const router = new OpenRouter(file, codec)
    const fetcher = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetcher)
    fetcher.mockResolvedValueOnce(
      Response.json({ error: { message: 'Invalid key' } }, { status: 401 }),
    )
    await expect(router.connect('wrong')).rejects.toThrow('Invalid key')
    await expect(readFile(file)).rejects.toMatchObject({ code: 'ENOENT' })
    fetcher.mockResolvedValueOnce(Response.json({ data: {} }))
    await router.connect('fixture-secret')
    expect(await readFile(file, 'utf8')).not.toContain('fixture-secret')
    const reopened = new OpenRouter(file, codec)
    await reopened.load()
    expect(reopened.connected).toBe(true)
    expect(fetcher).toHaveBeenCalledTimes(2)
    await reopened.disconnect()
    await expect(reopened.models()).rejects.toThrow(/OpenRouter/)
    await expect(readFile(file)).rejects.toMatchObject({ code: 'ENOENT' })
  })

  it('refuses plaintext storage when OS encryption is unavailable', async () => {
    const file = join(await temporaryFolder(), 'missing.json')
    const router = new OpenRouter(file, { ...codec, available: () => false })
    vi.stubGlobal('fetch', vi.fn())
    await expect(router.connect('key')).rejects.toThrow(/storage/)
    expect(fetch).not.toHaveBeenCalled()
    await expect(readFile(file)).rejects.toMatchObject({ code: 'ENOENT' })
  })

  it('addresses only the fixed API, restricts the model to the account catalogue and omits local parameters', async () => {
    const router = new OpenRouter(join(await temporaryFolder(), 'key.json'), codec)
    const fetcher = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json({ data: {} }))
      .mockResolvedValueOnce(Response.json({ data: [entry] }))
      .mockResolvedValueOnce(new Response('ok'))
    vi.stubGlobal('fetch', fetcher)
    await router.connect('fixture-secret')
    const raw = {
      messages: [{ role: 'user', content: 'question' }],
      params: generationParams({ replyLength: 1024, systemPrompt: '', temperature: 0.4 }),
      baseUrl: 'https://other.example',
    }
    const signal = new AbortController().signal
    await router.completion(entry.id, raw, signal)
    expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
      'https://openrouter.ai/api/v1/key',
      'https://openrouter.ai/api/v1/models/user?output_modalities=text&sort=most-popular',
      'https://openrouter.ai/api/v1/chat/completions',
    ])
    for (const [, options] of fetcher.mock.calls) {
      expect(options?.redirect).toBe('error')
      expect(new Headers(options?.headers).get('authorization')).toBe('Bearer fixture-secret')
      expect(new Headers(options?.headers).has('x-monstarx-name')).toBe(false)
    }
    expect(JSON.parse(String(fetcher.mock.calls.at(-1)?.[1]?.body))).toEqual({
      model: entry.id,
      messages: raw.messages,
      stream: true,
      stream_options: { include_usage: true },
      max_tokens: 513,
      temperature: 0.4,
    })
    fetcher.mockResolvedValueOnce(Response.json({ data: [] }))
    await expect(router.completion('retired', raw, signal)).rejects.toThrow(/no longer available/)
    expect(fetcher).toHaveBeenCalledTimes(4)
  })
})
