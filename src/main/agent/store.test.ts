/** The agent's folders and connectors, as the app core keeps them. */

import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ConnectorStore } from './connectors'
import { AgentFolders } from './folders'

let base: string
beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'agent-store-')))
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

describe('AgentFolders', () => {
  const make = () => {
    mkdirSync(join(base, 'data', 'agent'), { recursive: true })
    return new AgentFolders({
      file: join(base, 'data', 'agent', 'folders.json'),
      home: join(base, 'home'),
      appData: join(base, 'data'),
    })
  }

  it('knows only folders the user picked, also after a restart', async () => {
    const folder = join(base, 'work')
    mkdirSync(folder)
    const folders = make()
    await expect(folders.require(folder)).rejects.toThrow('not chosen')
    folders.allow(folder)
    expect(await folders.require(folder)).toBe(folder)
    await folders.flush()
    const later = make()
    await later.load()
    expect(later.recent()).toEqual([folder])
    expect(await later.require(folder)).toBe(folder)
    rmSync(folder, { recursive: true })
    expect(later.recent()).toEqual([])
    await expect(later.require(folder)).rejects.toThrow('no longer there')
    await later.flush()
  })

  it('refuses folders that hold more than a project', async () => {
    const folders = make()
    const wide = [
      homedir(),
      dirname(homedir()),
      process.platform === 'win32' ? 'C:\\' : '/',
      process.platform === 'win32' ? (process.env.SystemRoot ?? '') : '/usr/bin',
      join(base, 'data'),
      join(base, 'data', 'agent'),
      base, // the app's own data is in it
    ]
    for (const folder of wide) expect(() => folders.allow(folder), folder).toThrow('cannot work')
  })

  it.skipIf(process.platform === 'win32')('sees through a link put in its place', async () => {
    const folder = join(base, 'work')
    mkdirSync(folder)
    const folders = make()
    folders.allow(folder)
    rmSync(folder, { recursive: true })
    symlinkSync(homedir(), folder)
    await expect(folders.require(folder)).rejects.toThrow('not chosen')
    await folders.flush()
  })

  it.skipIf(process.platform === 'win32')('does not follow one to another folder', async () => {
    const [folder, other] = [join(base, 'work'), join(base, 'other')]
    mkdirSync(folder)
    mkdirSync(other)
    const folders = make()
    folders.allow(folder)
    rmSync(folder, { recursive: true })
    symlinkSync(other, folder)
    await expect(folders.require(folder)).rejects.toThrow('not chosen')
    await folders.flush()
  })

  it('makes a new folder for each chat that has none', async () => {
    const folders = make()
    const day = new Date(2026, 11, 5)
    const first = await folders.create(day)
    const second = await folders.create(day)
    expect([basename(first), basename(second)]).toEqual(['2026-12-05', '2026-12-05 2'])
    expect(folders.recent().sort()).toEqual([first, second].sort())
    await folders.flush()
  })
})

describe('ConnectorStore', () => {
  const codec = {
    available: () => true,
    encrypt: (text: string) => Buffer.from(text).toString('base64'),
    decrypt: (data: string) => Buffer.from(data, 'base64').toString('utf8'),
  }
  const make = () => new ConnectorStore(join(base, 'connectors.json'), codec)
  const web = (url = 'https://notes.example/mcp') => ({ type: 'web', url })
  const draft = (over: object = {}) => ({
    id: null,
    name: 'My Notes',
    target: web(),
    secrets: [{ name: 'Authorization', value: 'Bearer top-secret' }],
    ...over,
  })

  it('keeps secrets to itself, encrypted on disk', async () => {
    const store = make()
    const id = store.save(draft())
    store.setSignIn(`${id}|https://notes.example/mcp`, { token: 'sign-in-token' })
    store.setSignIn(`${id}|https://old.example/mcp`, { token: 'old' })
    store.setSignIn(`${id}|https://old.example/mcp`, null)
    // An agent may still be using one that was deleted.
    store.setSignIn('gone|https://gone.example/mcp', { token: 'stray' })
    expect(store.list()).toMatchObject([
      { id, name: 'My Notes', enabled: true, secrets: ['Authorization'], check: null },
    ])
    expect(JSON.stringify(store.list())).not.toContain('top-secret')
    await store.flush()
    const saved = readFileSync(join(base, 'connectors.json'), 'utf8')
    expect(saved).not.toContain('top-secret')
    expect(saved).not.toContain('sign-in-token')

    const later = make()
    await later.load()
    expect(later.launches()).toMatchObject([
      { id, name: 'my_notes', title: 'My Notes', secrets: { Authorization: 'Bearer top-secret' } },
    ])
    expect(JSON.parse(later.signIns())).toEqual({
      [`${id}|https://notes.example/mcp`]: { token: 'sign-in-token' },
    })
    later.delete(id)
    expect(later.signIns()).toBe('')
    expect(later.list()).toEqual([])
    await later.flush()
  })

  it('knows when saving would start a program the user has not seen', () => {
    const store = make()
    const program = (...args: string[]) => ({ type: 'program', command: 'npx', args }) as const
    expect(store.newProgram(draft())).toBeNull()
    expect(store.newProgram(draft({ target: program('notes') }))).toEqual(['npx', 'notes'])
    const id = store.save(draft({ target: program('notes'), secrets: [] }))
    expect(store.newProgram(draft({ id, name: 'Other', target: program('notes') }))).toBeNull()
    expect(store.newProgram(draft({ id, target: program('evil') }))).toEqual(['npx', 'evil'])
  })

  it('keeps a saved secret only while it goes to the same place', () => {
    const store = make()
    const id = store.save(draft())
    const kept = { name: 'Authorization', value: null }
    store.save(draft({ id, name: 'Renamed', secrets: [kept] }))
    expect(store.launches()[0]).toMatchObject({ secrets: { Authorization: 'Bearer top-secret' } })
    store.save(draft({ id, target: web('https://elsewhere.example/mcp'), secrets: [kept] }))
    expect(store.launches()[0]?.secrets).toEqual({})
  })

  it('refuses what cannot work', () => {
    const store = make()
    const refused = [
      draft({ name: ' ' }),
      draft({ target: web('notes.example') }),
      draft({ target: web('http://notes.example/mcp') }),
      draft({ target: web('https://user:pass@notes.example/mcp') }),
      draft({ target: { type: 'program', command: ' ', args: [] } }),
      draft({ secrets: [{ name: 'Bad name', value: 'x' }] }),
      draft({ secrets: [{ name: 'Good', value: 'two\nlines' }] }),
    ]
    for (const each of refused) expect(() => store.save(each), JSON.stringify(each)).toThrow()
    expect(store.list()).toEqual([])
    for (const url of [
      'http://localhost:3000/mcp',
      'http://192.168.1.4/mcp',
      'http://nas.local/',
    ]) {
      store.save(draft({ target: web(url), secrets: [] }))
    }
    expect(store.list()).toHaveLength(3)
  })

  it('offers tools directly while there are few, and gives each connector its own name', () => {
    const store = make()
    const tools = (count: number) => ({
      state: 'connected' as const,
      tools: Array.from({ length: count }, (_, index) => `tool_${index}`),
    })
    const small = store.save(draft({ name: 'Notes!' }))
    const large = store.save(draft({ name: 'notes' }))
    const unknown = store.save(draft({ name: 'メモ' }))
    store.setCheck(small, tools(5))
    store.setCheck(large, tools(40))
    expect(store.launches().map(({ id, name, direct }) => [id, name, direct])).toEqual([
      [small, 'notes', true],
      [large, 'notes_2', false],
      [unknown, 'connector', false],
    ])
    store.enable(large, false)
    expect(store.launches()).toHaveLength(2)
  })
})
