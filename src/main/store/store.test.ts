import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { generationParams, modelInfo } from '@shared/testing'
import type { Chat, RecentModel, Settings } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { PickedPaths } from '../access'
import { temporaryFolder, writeFiles } from '../testing'
import { toChatRequest, toLoadRequest, toParams, toSettingsPatch } from '../validate'
import { ChatStore, normalizeChat } from './chats'
import { DEFAULT_SETTINGS, normalizeSettings, SettingsStore } from './settings'

const recent = (name: string, adapterPath: string | null = null): RecentModel => ({
  modelPath: `/models/${name}`,
  modelName: name,
  adapterPath,
  adapterName: adapterPath ? 'adapter' : null,
  sizeBytes: 1,
  lastUsedAt: 1,
})

describe('settings', () => {
  it('fall back to defaults for anything missing or damaged', () => {
    expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS)
    expect(
      normalizeSettings({
        theme: 'neon',
        apiPort: 80,
        customPython: 42,
        recentModels: [{ modelPath: 7 }, recent('good')],
        modelParams: { '/a': { temperature: 'hot' }, '/b': generationParams() },
        sidebarOpen: 'yes',
      }),
    ).toEqual({
      ...DEFAULT_SETTINGS,
      recentModels: [recent('good')],
      modelParams: { '/b': generationParams() },
    })
  })

  it('keep generation settings saved before thinking limits existed', () => {
    const { thinkingLimit: _absent, ...older } = generationParams({ replyLength: 4096 })
    const loaded = normalizeSettings({ modelParams: { '/m': older } })
    expect(loaded.modelParams['/m']).toEqual(generationParams({ replyLength: 4096 }))
    const limited = normalizeSettings({ modelParams: { '/m': { ...older, thinkingLimit: 512 } } })
    expect(limited.modelParams['/m']?.thinkingLimit).toBe(512)
  })

  it('keep valid values', () => {
    const settings: Settings = {
      theme: 'dark',
      apiPort: 1234,
      customPython: '/venv/bin/python',
      recentModels: [recent('a', '/adapters/x')],
      modelParams: {},
      sidebarOpen: false,
      checkForUpdates: false,
      language: 'ja',
      acceptedDisclaimer: '2026-12-10',
    }
    expect(normalizeSettings(settings)).toEqual(settings)
  })

  it('are saved to disk and announced when they change', async () => {
    const file = join(await temporaryFolder(), 'nested', 'settings.json')
    const seen: Settings[] = []
    const store = new SettingsStore(file, (settings) => seen.push(settings))
    await store.load()
    expect(store.get()).toEqual(DEFAULT_SETTINGS)

    store.update({ theme: 'dark' })
    store.update({ apiPort: 9000 })
    await store.flush()
    expect(JSON.parse(await readFile(file, 'utf8'))).toMatchObject({ theme: 'dark', apiPort: 9000 })
    expect(seen).toHaveLength(2)

    const reopened = new SettingsStore(file, () => {})
    await reopened.load()
    expect(reopened.get()).toMatchObject({ theme: 'dark', apiPort: 9000 })
  })

  it('remember recent models, newest first and without duplicates', async () => {
    const store = new SettingsStore(join(await temporaryFolder(), 'settings.json'), () => {})
    store.rememberModel(recent('a'))
    store.rememberModel(recent('b'))
    store.rememberModel(recent('a', '/adapters/x'))
    store.rememberModel(recent('a'))
    expect(store.get().recentModels.map((model) => [model.modelName, model.adapterPath])).toEqual([
      ['a', null],
      ['a', '/adapters/x'],
      ['b', null],
    ])
    await store.flush()
  })
})

describe('chats', () => {
  const chat = (id: string, updatedAt: number): Chat => ({
    id,
    title: `Chat ${id}`,
    createdAt: 1,
    updatedAt,
    messages: [{ id: 'm1', role: 'user', content: 'Hello', createdAt: 1 }],
  })

  it('are saved, listed newest first, read back and deleted', async () => {
    const store = new ChatStore(join(await temporaryFolder(), 'chats'))
    expect(await store.list()).toEqual([])
    await store.save(chat('older', 100))
    await store.save(chat('newer', 200))

    expect((await store.list()).map((summary) => summary.id)).toEqual(['newer', 'older'])
    expect(await store.get('older')).toEqual(chat('older', 100))

    await store.delete('older')
    expect(await store.get('older')).toBeNull()
    expect((await store.list()).map((summary) => summary.id)).toEqual(['newer'])
  })

  it('are found again by a new store on the same folder', async () => {
    const folder = await temporaryFolder()
    await new ChatStore(folder).save(chat('kept', 5))
    await writeFiles(folder, { 'broken.json': '{not json', 'notes.txt': 'ignored' })
    expect((await new ChatStore(folder).list()).map((summary) => summary.id)).toEqual(['kept'])
  })

  it('never turn an id into a path outside their folder', async () => {
    const folder = await temporaryFolder()
    const store = new ChatStore(join(folder, 'chats'))
    await writeFiles(folder, { 'secret.json': chat('secret', 1) })

    expect(await store.get('../secret')).toBeNull()
    await expect(store.save(chat('../escape', 1))).rejects.toThrow('malformed')
    await store.delete('../secret')
    expect(JSON.parse(await readFile(join(folder, 'secret.json'), 'utf8')).id).toBe('secret')
  })

  it('rebuild messages from known fields only', () => {
    const restored = normalizeChat({
      id: 'abc',
      title: 'T',
      messages: [
        { id: '1', role: 'user', content: 'Hi', injected: true },
        { id: '2', role: 'assistant', content: 'Partial', status: 'streaming' },
        { id: '3', role: 'system', content: 'not a chat role' },
        'junk',
      ],
    })
    expect(restored?.messages).toHaveLength(2)
    expect(restored?.messages[0]).not.toHaveProperty('injected')
    // A reply that was mid-stream when the app quit is shown as stopped.
    expect(restored?.messages[1]).toMatchObject({ status: 'stopped', reasoning: '', stats: null })
    expect(normalizeChat({ id: 'abc' })).toBeNull()
  })
})

describe('input from the interface', () => {
  const model = modelInfo({ contextWindow: 8192 })

  it('is rebuilt into a chat request the model can take', () => {
    const request = toChatRequest(
      {
        messages: [{ role: 'user', content: 'Hi', extra: 1 }],
        params: { contextLength: 1_000_000, replyLength: 256, temperature: 0.3 },
      },
      model,
    )
    expect(request.messages).toEqual([{ role: 'user', content: 'Hi' }])
    expect(request.params).toMatchObject({
      contextLength: 8192,
      replyLength: 256,
      temperature: 0.3,
    })
  })

  it('is refused when malformed', () => {
    expect(() => toChatRequest({}, model)).toThrow('needs messages')
    expect(() => toChatRequest({ messages: [{ role: 'system', content: 'x' }] }, model)).toThrow()
    expect(() => toLoadRequest({ adapterPath: '/a' })).toThrow('model folder')
    expect(toLoadRequest({ modelPath: '/m', adapterPath: 5 })).toMatchObject({ adapterPath: null })
    expect(toParams('garbage', model)).toEqual(toParams({}, model))
    expect(toParams({ replyLength: 4096, thinkingLimit: 1024 }, model).thinkingLimit).toBe(1024)
    expect(toParams({ thinkingLimit: null }, model).thinkingLimit).toBeNull()
    expect(toParams({ thinkingLimit: 'lots' }, model).thinkingLimit).toBeNull()
  })

  it('cannot change settings that run programs or grant folder access', () => {
    expect(
      toSettingsPatch({
        theme: 'dark',
        customPython: '/tmp/evil',
        recentModels: [],
        apiPort: 9000,
      }),
    ).toEqual({ theme: 'dark', apiPort: 9000 })
  })

  it('can only name folders the user picked', () => {
    const picked = new PickedPaths()
    picked.allow('/models/chosen')
    expect(picked.require('/models/chosen')).toBe('/models/chosen')
    expect(picked.require('/models/other/../chosen')).toBe('/models/chosen')
    expect(() => picked.require('/etc')).toThrow('not chosen')
    expect(() => picked.require(undefined)).toThrow('not chosen')
  })
})
