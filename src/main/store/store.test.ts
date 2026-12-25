import { readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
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

  it('round-trips supported Memory Saver presets and clears Off and invalid values', () => {
    for (const value of [5, 10, 15, 0, 6, '5', null]) {
      const saved = normalizeSettings({
        modelParams: { '/m': { ...generationParams(), memorySaverGB: value } },
      }).modelParams['/m']
      const expected = value === 5 || value === 10 || value === 15 ? value : undefined
      expect(saved?.memorySaverGB).toBe(expected)
      expect(toParams(saved, modelInfo({ memorySaverPresets: [15, 10, 5] })).memorySaverGB).toBe(
        expected,
      )
      expect(toParams(saved, modelInfo()).memorySaverGB).toBeUndefined()
    }
  })

  it('keeps smaller batches per local model without changing the context or reply limit', () => {
    const params = generationParams({ compactMemory: true })
    const saved = normalizeSettings({ modelParams: { '/m': params } }).modelParams['/m']
    expect(saved).toEqual(params)
    for (const format of ['mlx', 'gguf'] as const) {
      expect(toParams(saved, modelInfo({ format }))).toEqual(params)
    }
    for (const model of [
      modelInfo({ format: 'remote' }),
      modelInfo({ format: 'unknown' }),
      modelInfo({ missing: true }),
    ]) {
      expect(toParams(saved, model).compactMemory).toBeUndefined()
    }
    for (const compactMemory of ['true', 1, false, null]) {
      expect(toParams({ ...params, compactMemory }, modelInfo()).compactMemory).toBeUndefined()
    }
    const both = { ...params, memorySaverGB: 5 }
    expect(toParams(both, modelInfo({ memorySaverPresets: [10, 5] }))).toEqual(
      generationParams({ memorySaverGB: 5 }),
    )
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
      modelsFolder: '/Volumes/Models',
      recentModels: [
        recent('a', '/adapters/x'),
        {
          ...recent('remote'),
          modelPath: 'http://studio.local:8090/v1#qwen4',
          remote: {
            baseUrl: 'http://studio.local:8090/v1',
            modelId: 'qwen4',
            kind: 'monstarx',
            host: 'studio.local',
          },
        },
      ],
      modelParams: {},
      sidebarOpen: false,
      checkForUpdates: false,
      greetOnLoad: false,
      language: 'ja',
      acceptedDisclaimer: '2026-12-10',
      shareOnNetwork: true,
      menuBar: true,
      startInMenuBar: true,
      startupModel: { modelPath: '/Models/a', adapterPath: '/adapters/x' },
      llamaBackend: 'vulkan',
    }
    expect(normalizeSettings(settings)).toEqual(settings)
    // Sharing stays off unless it was turned on, and a damaged remote entry is dropped.
    expect(normalizeSettings({ shareOnNetwork: 'yes' }).shareOnNetwork).toBe(false)
    const damaged = { ...recent('r'), remote: { baseUrl: 'file:///etc', modelId: 'x' } }
    expect(normalizeSettings({ recentModels: [damaged] }).recentModels[0]).not.toHaveProperty(
      'remote',
    )
  })

  it('start without a window only from the menu bar, and load only a model folder', () => {
    // Without the icon in the menu bar, there would be no way back to the app.
    expect(normalizeSettings({ startInMenuBar: true }).startInMenuBar).toBe(false)
    expect(normalizeSettings({ menuBar: true, startInMenuBar: true }).startInMenuBar).toBe(true)
    expect(normalizeSettings({ menuBar: 'yes' }).menuBar).toBe(false)

    expect(normalizeSettings({ startupModel: { modelPath: '/Models/a' } }).startupModel).toEqual({
      modelPath: '/Models/a',
      adapterPath: null,
    })
    for (const startupModel of [
      'Models/a',
      { modelPath: 'relative/a' },
      { modelPath: 'http://studio.local:8090/v1#qwen4' },
      { adapterPath: '/adapters/x' },
    ]) {
      expect(normalizeSettings({ startupModel }).startupModel).toBeNull()
    }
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

  it('forget one recent model, and no longer load it at start-up', async () => {
    const store = new SettingsStore(join(await temporaryFolder(), 'settings.json'), () => {})
    store.rememberModel(recent('b'))
    store.rememberModel(recent('a', '/adapters/x'))
    store.rememberModel(recent('a'))
    store.update({ startupModel: { modelPath: '/models/a', adapterPath: null } })

    expect(store.forgetModel('/models/a', '/adapters/x')).toMatchObject({ modelName: 'a' })
    expect(store.get().startupModel).toEqual({ modelPath: '/models/a', adapterPath: null })
    expect(store.forgetModel('/models/a', null)).toMatchObject({ modelName: 'a' })
    expect(store.get().startupModel).toBeNull()
    expect(store.get().recentModels.map((model) => model.modelName)).toEqual(['b'])
    expect(store.forgetModel('/models/never-used', null)).toBeNull()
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

  it('keeps the last of overlapping saves and serializes deletion after pending replies', async () => {
    const store = new ChatStore(await temporaryFolder())
    await Promise.all([
      store.save(chat('pair', 1)),
      store.save(chat('pair', 2)),
      store.save(chat('pair', 3)),
    ])
    expect((await store.get('pair'))?.updatedAt).toBe(3)
    await Promise.all([store.save(chat('pair', 4)), store.delete('pair')])
    expect(await store.get('pair')).toBeNull()
    expect(await store.list()).toEqual([])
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

  it('keep the files a message was sent with, and drop damaged ones', () => {
    const image = {
      kind: 'image',
      name: 'cat.png',
      sizeBytes: 3,
      dataUrl: 'data:image/png;base64,iVBO',
      width: 1,
      height: 1,
    }
    const restored = normalizeChat({
      id: 'abc',
      messages: [
        {
          id: '1',
          role: 'user',
          content: '',
          attachments: [
            { kind: 'document', name: 'notes.md', sizeBytes: 5, text: '# Hi', extra: true },
            image,
            { ...image, dataUrl: 'data:text/html;base64,PHNjcmlwdD4=' },
            { kind: 'document', name: 'no text' },
          ],
        },
        { id: '2', role: 'user', content: 'Plain', attachments: [] },
      ],
    })
    expect(restored?.messages[0]).toMatchObject({
      attachments: [{ kind: 'document', name: 'notes.md', sizeBytes: 5, text: '# Hi' }, image],
    })
    expect(restored?.messages[0]).not.toHaveProperty('attachments.0.extra')
    expect(restored?.messages[1]).not.toHaveProperty('attachments')
  })

  it('keep what an agent did, with steps cut off by a quit shown as stopped', () => {
    const step = {
      kind: 'step',
      id: 's1',
      step: 'command',
      subject: 'make',
      access: 'folder',
      status: 'done',
      output: 'ok',
      changes: [{ path: 'a.txt', kind: 'created', added: 1, removed: 0, diff: '+a' }],
      seconds: 2,
    }
    const restored = normalizeChat({
      id: 'abc',
      agent: { folder: '/work', mode: 'anything' },
      messages: [
        {
          id: '1',
          role: 'assistant',
          content: 'Done.',
          agent: {
            items: [
              { kind: 'text', text: 'First', extra: true },
              { kind: 'thinking', text: 'Hm', seconds: 1 },
              { kind: 'compacted' },
              step,
              { ...step, id: 's2', status: 'asking', access: 'everything' },
              { ...step, step: 'unknown' },
              { ...step, changes: ['junk', { path: 'a', kind: 'unknown' }] },
            ],
            leaf: 'leaf',
            changedFiles: 1,
            folder: '/before',
            left: ['a.txt'],
            partial: true,
          },
        },
      ],
    })
    const { access: _none, ...rest } = step
    expect(restored?.agent).toEqual({ folder: '/work', mode: 'ask' })
    expect(restored?.messages[0]).toMatchObject({
      agent: { leaf: 'leaf', changedFiles: 1, folder: '/before', left: ['a.txt'], partial: true },
    })
    expect(restored?.messages[0]).toHaveProperty('agent.items', [
      { kind: 'text', text: 'First' },
      { kind: 'thinking', text: 'Hm', seconds: 1 },
      { kind: 'compacted' },
      step,
      { ...rest, id: 's2', status: 'stopped' },
      { ...step, changes: [] },
    ])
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

  it('carries text and images, but only images held in the message itself', () => {
    const picture = { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,/9j/4AAQ' } }
    const content = [picture, { type: 'text', text: 'What is this?', extra: 1 }]
    expect(toChatRequest({ messages: [{ role: 'user', content }] }, model).messages).toEqual([
      { role: 'user', content: [picture, { type: 'text', text: 'What is this?' }] },
    ])
    // The engine would fetch any other URL from the network itself.
    for (const url of ['https://example.com/cat.png', 'file:///etc/passwd', 'data:text/html,<b>']) {
      const message = { role: 'user', content: [{ type: 'image_url', image_url: { url } }] }
      expect(() => toChatRequest({ messages: [message] }, model)).toThrow('only text and images')
    }
    // Only the user's messages carry files.
    const reply = { role: 'assistant', content: [{ type: 'text', text: 'x' }] }
    expect(() => toChatRequest({ messages: [reply] }, model)).toThrow()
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
    // Paths are compared resolved: on Windows, /models/chosen is D:\models\chosen.
    picked.allow('/models/chosen')
    expect(picked.require('/models/chosen')).toBe(resolve('/models/chosen'))
    expect(picked.require('/models/other/../chosen')).toBe(resolve('/models/chosen'))
    expect(() => picked.require('/etc')).toThrow('not chosen')
    expect(() => picked.require(undefined)).toThrow('not chosen')
  })
})
