import { execFileSync } from 'node:child_process'
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ReplyChanges } from './changes'
import { savedChanges, undoChanges } from './undo'

/** The time the disk gives every file while the clock stands still, or null when it runs. */
const clock = vi.hoisted(() => ({ still: null as number | null }))
vi.mock('node:fs/promises', async (original) => {
  const actual = await original<typeof import('node:fs/promises')>()
  const lstat = async (path: string) => {
    const info = await actual.lstat(path)
    if (clock.still === null) return info
    return Object.assign(info, { mtimeMs: clock.still, ctimeMs: clock.still })
  }
  return { ...actual, lstat }
})

let base: string
let folder: string
let store: string
let changes: ReplyChanges

/** A stand-in for the harness's own patches: every line changes. */
const patch = (path: string, before: string, after: string) =>
  [
    `--- ${path}`,
    `+++ ${path}`,
    '@@ -1 +1 @@',
    ...(before ? before.split('\n').map((line) => `-${line}`) : []),
    ...(after ? after.split('\n').map((line) => `+${line}`) : []),
  ].join('\n')

/** How many random runs of each kind. More find more, and take longer. */
const SEEDS = Number(process.env.MXS_UNDO_SEEDS ?? 15)
const at = (path: string) => join(folder, ...path.split('/'))
const read = (path: string) => readFileSync(at(path), 'utf8')
function put(path: string, text: string): void {
  mkdirSync(join(at(path), '..'), { recursive: true })
  writeFileSync(at(path), text)
}
/** Changes a file the way a file tool does. */
async function edit(path: string, text: string | null) {
  const earlier = existsSync(at(path)) ? { text: read(path) } : null
  await changes.begin([await changes.keep(at(path))])
  if (text === null) unlinkSync(at(path))
  else put(path, text)
  return changes.after(at(path), earlier)
}
/** Moves a file the way a file tool does. */
async function move(from: string, to: string) {
  await changes.begin([await changes.keep(at(from)), await changes.keep(at(to))], true)
  mkdirSync(join(at(to), '..'), { recursive: true })
  renameSync(at(from), at(to))
  return changes.moved(new Map([[at(from), at(to)]]))
}
/** Changes files the way a command does. */
async function command(run: () => void) {
  await changes.lookOver()
  await changes.commandStarts()
  run()
  return changes.afterCommand()
}
/** As on a disk where copies take space, with only files that are too large for one. */
const withoutCopies = () => Object.assign(changes, { copyAll: async () => new Map() })

/** Everything in the folder: what is in files, and `/` for folders. */
function all(): Record<string, string> {
  const found = readdirSync(folder, { recursive: true, withFileTypes: true }).map((entry) => {
    const full = join(entry.parentPath, entry.name)
    const path = full.slice(folder.length + 1).replaceAll('\\', '/')
    return [path, entry.isDirectory() ? '/' : readFileSync(full, 'utf8')]
  })
  return Object.fromEntries(found.sort(([a = ''], [b = '']) => (a < b ? -1 : 1)))
}

/** What the Trash was given: the files in it, by their paths. */
let trashed: Record<string, string>
const undo = (from = store, where = folder) =>
  undoChanges(from, where, {
    name: 'Undone',
    trash: async (path) => {
      const files = readdirSync(path, { recursive: true, withFileTypes: true })
      for (const file of files.filter((each) => each.isFile())) {
        const full = join(file.parentPath, file.name)
        trashed[full.slice(path.length + 1).replaceAll('\\', '/')] = readFileSync(full, 'utf8')
      }
      rmSync(path, { recursive: true })
    },
  })

beforeEach(() => {
  trashed = {}
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'changes-')))
  folder = join(base, 'work')
  store = join(base, 'store')
  mkdirSync(folder)
  put('notes.txt', 'one')
  put('sub/keep.txt', 'keep')
  changes = new ReplyChanges(folder, store, patch)
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

describe('changes by file tools', () => {
  it('describes a change and undoes it, folders and all', async () => {
    expect(await edit('notes.txt', 'two')).toEqual({
      path: 'notes.txt',
      kind: 'changed',
      added: 1,
      removed: 1,
      diff: '@@ -1 +1 @@\n-one\n+two',
    })
    expect((await edit('new/deep/b.txt', 'b')).kind).toBe('created')
    await edit('notes.txt', 'three')
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: false })
    await changes.finish()

    expect(await undo()).toMatchObject({ restored: 2, skipped: [] })
    expect(read('notes.txt')).toBe('one')
    expect(existsSync(at('new'))).toBe(false)
    expect(existsSync(store)).toBe(false)
  })

  it('keeps what was there in the folder when the disk has no Trash', async () => {
    await edit('notes.txt', 'two')
    await changes.finish()
    const options = { name: 'Undone', trash: () => Promise.reject(new Error('No Trash here.')) }
    expect(await undoChanges(store, folder, options)).toMatchObject({
      skipped: [],
      replaced: { name: 'Undone', trashed: false },
    })
    expect(read('notes.txt')).toBe('one')
    expect(read('Undone/notes.txt')).toBe('two')
  })

  it('leaves a file alone that changed again since', async () => {
    await edit('notes.txt', 'two')
    await edit('b.txt', 'b')
    await changes.finish()
    put('notes.txt', 'mine')
    expect(await undo()).toEqual({
      restored: 1,
      skipped: ['notes.txt'],
      replaced: { name: 'Undone', trashed: true },
    })
    expect(read('notes.txt')).toBe('mine')
    expect(existsSync(at('b.txt'))).toBe(false)
    expect(trashed).toEqual({ 'b.txt': 'b' })

    // It can be tried again once the file is as the reply left it.
    put('notes.txt', 'two')
    expect(await undo()).toMatchObject({ restored: 1, skipped: [] })
    expect(read('notes.txt')).toBe('one')
    expect(existsSync(store)).toBe(false)
  })

  it('undoes two replies that changed the same file, in either order', async () => {
    await edit('notes.txt', 'two')
    await changes.finish()
    const first = store
    store = join(base, 'second')
    changes = new ReplyChanges(folder, store, patch)
    await edit('notes.txt', 'three')
    await changes.finish()
    expect((await undo(first)).skipped).toEqual(['notes.txt'])
    expect((await undo()).skipped).toEqual([])
    expect(read('notes.txt')).toBe('two')
    expect((await undo(first)).skipped).toEqual([])
    expect(read('notes.txt')).toBe('one')
  })

  it('says when an existing file cannot be shown, rather than calling it new', () => {
    expect(changes.preview(at('notes.txt'), { text: null }, { text: 'new' })).toMatchObject({
      kind: 'changed',
      diff: null,
    })
  })

  it('does not count a file changed back to what it was', async () => {
    await edit('notes.txt', 'two')
    await edit('notes.txt', 'one')
    expect((await changes.summary()).changedFiles).toBe(0)
  })

  it('refuses to undo in another folder than the reply worked in', async () => {
    await edit('notes.txt', 'two')
    await changes.finish()
    await expect(undo(store, join(folder, 'sub'))).rejects.toThrow(/another folder/)
    expect(read('notes.txt')).toBe('two')
  })

  it('keeps nothing for a reply that changed nothing', async () => {
    await changes.lookOver()
    await changes.commandStarts()
    expect(await changes.afterCommand()).toEqual([])
    await changes.finish()
    expect(existsSync(store)).toBe(false)
  })
})

describe('changes by commands', () => {
  it('finds files made, changed, deleted and moved, and undoes them all', async () => {
    put('gone.txt', 'gone')
    put('moved.txt', 'the same')
    if (process.platform !== 'win32') chmodSync(at('gone.txt'), 0o755)
    await changes.lookOver()
    await changes.commandStarts()
    put('notes.txt', 'changed by a command')
    put('made/by/command.txt', 'new')
    rmSync(at('gone.txt'))
    rmSync(at('moved.txt'))
    put('sub/moved.txt', 'the same')
    const found = await changes.afterCommand()
    expect(
      Object.fromEntries(found.map((change) => [change.path, [change.kind, change.from]])),
    ).toEqual({
      'notes.txt': ['changed', undefined],
      'made/by/command.txt': ['created', undefined],
      'gone.txt': ['deleted', undefined],
      'sub/moved.txt': ['moved', 'moved.txt'],
    })

    // A second command, and a file tool in between.
    await edit('notes.txt', 'by a tool')
    await changes.lookOver()
    await changes.commandStarts()
    put('notes.txt', 'again')
    expect((await changes.afterCommand()).map((change) => change.diff)).toEqual([
      '@@ -1 +1 @@\n-by a tool\n+again',
    ])
    await changes.finish()

    expect((await undo()).skipped).toEqual([])
    expect(readdirSync(folder).sort()).toEqual(['gone.txt', 'moved.txt', 'notes.txt', 'sub'])
    expect(readdirSync(at('sub'))).toEqual(['keep.txt'])
    expect(read('notes.txt')).toBe('one')
    expect(read('gone.txt')).toBe('gone')
    if (process.platform !== 'win32') expect(statSync(at('gone.txt')).mode & 0o777).toBe(0o755)
  })

  it('ignores generated folders and files that were only touched', async () => {
    await changes.lookOver()
    await changes.commandStarts()
    put('node_modules/x/index.js', 'x')
    put('.git/HEAD', 'ref')
    put('notes.txt', 'one')
    expect(await changes.afterCommand()).toEqual([])
  })

  it('restores a file whose name only changed its capitals', async () => {
    put('README.MD', 'readme')
    put('Docs/a.txt', 'a')
    await changes.lookOver()
    await changes.commandStarts()
    renameSync(at('README.MD'), at('README.md'))
    renameSync(at('Docs'), at('docs'))
    await changes.afterCommand()
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(readdirSync(folder).sort()).toEqual(['Docs', 'README.MD', 'notes.txt', 'sub'])
    expect(read('README.MD')).toBe('readme')
    expect(read('Docs/a.txt')).toBe('a')
  })

  it('moves back what it could keep no copy of', async () => {
    // As on a disk where copies take space, and the file is too large for one.
    withoutCopies()
    put('video.mov', 'much')
    put('project/node_modules/x/index.js', 'x')
    put('project/a.txt', 'a')
    await changes.lookOver()
    await changes.commandStarts()
    mkdirSync(at('films'))
    renameSync(at('video.mov'), at('films/video.mov'))
    renameSync(at('project'), at('renamed'))
    const found = await changes.afterCommand()
    expect(found).toContainEqual(
      expect.objectContaining({ kind: 'moved', from: 'video.mov', path: 'films/video.mov' }),
    )
    await changes.finish()
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: false })
    expect((await undo()).skipped).toEqual([])
    expect(readdirSync(folder).sort()).toEqual(['notes.txt', 'project', 'sub', 'video.mov'])
    expect(read('video.mov')).toBe('much')
    expect(read('project/node_modules/x/index.js')).toBe('x')
    expect(read('project/a.txt')).toBe('a')
  })

  it('says when something is gone that cannot come back', async () => {
    put('.git/HEAD', 'ref')
    put('target/results.txt', 'by hand')
    put('rust/Cargo.toml', '')
    put('rust/target/debug.o', 'generated')
    await changes.lookOver()
    await changes.commandStarts()
    for (const path of ['.git', 'target', 'rust/target']) rmSync(at(path), { recursive: true })
    const found = await changes.afterCommand()
    expect(found.map(({ path, kind }) => [path, kind])).toEqual(
      expect.arrayContaining([
        ['.git', 'deleted'],
        ['target/results.txt', 'deleted'],
      ]),
    )
    expect(found).toHaveLength(2)
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: true })
    await changes.finish()
    expect((await undo()).skipped).toEqual(['.git'])
    expect(read('target/results.txt')).toBe('by hand')
  })

  it('restores a file that became a folder, and the files after it', async () => {
    put('config', 'settings')
    put('zoo.txt', 'zoo')
    await changes.lookOver()
    await changes.commandStarts()
    rmSync(at('config'))
    put('config/part.txt', 'part')
    rmSync(at('zoo.txt'))
    await changes.afterCommand()
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(read('config')).toBe('settings')
    expect(read('zoo.txt')).toBe('zoo')
  })

  it('leaves what the user saved during a command in the Trash', async () => {
    await changes.lookOver()
    await changes.commandStarts()
    put('notes.txt', 'an essay')
    put('new.txt', 'also mine')
    await changes.afterCommand()
    await changes.finish()
    await undo()
    expect(read('notes.txt')).toBe('one')
    expect(trashed).toEqual({ 'notes.txt': 'an essay', 'new.txt': 'also mine' })
    expect(readdirSync(folder).sort()).toEqual(['notes.txt', 'sub'])
  })

  it('counts a file that was moved once, also from the record on disk', async () => {
    await changes.lookOver()
    await changes.commandStarts()
    renameSync(at('notes.txt'), at('sub/notes.txt'))
    rmSync(at('sub/keep.txt'))
    await changes.afterCommand()
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: false })
    expect(await savedChanges(store)).toEqual({ changedFiles: 2, partial: false })
  })

  describe.skipIf(process.platform === 'win32')('with links and pipes', () => {
    it('writes nowhere but in the folder when it undoes', async () => {
      const outside = join(base, 'outside')
      mkdirSync(outside)
      writeFileSync(join(outside, 'mine.txt'), 'mine')
      put('d/evil.txt', 'evil')
      await changes.lookOver()
      await changes.commandStarts()
      rmSync(at('d'), { recursive: true })
      put('notes.txt', 'two')
      await changes.afterCommand()
      await changes.finish()
      symlinkSync(outside, at('d'))
      symlinkSync(join(outside, 'mine.txt'), at('notes.txt.restoring'))
      expect((await undo()).skipped).toEqual(['d/evil.txt'])
      expect(readdirSync(outside)).toEqual(['mine.txt'])
      expect(readFileSync(join(outside, 'mine.txt'), 'utf8')).toBe('mine')
      expect(read('notes.txt')).toBe('one')
    })

    it('puts a link back as a link', async () => {
      symlinkSync('notes.txt', at('link'))
      await changes.lookOver()
      await changes.commandStarts()
      unlinkSync(at('link'))
      expect(await changes.afterCommand()).toMatchObject([{ path: 'link', kind: 'deleted' }])
      await changes.finish()
      await undo()
      expect(readlinkSync(at('link'))).toBe('notes.txt')
    })

    it('does not wait for a pipe in the place of a file', async () => {
      await changes.lookOver()
      await changes.commandStarts()
      rmSync(at('notes.txt'))
      execFileSync('mkfifo', [at('notes.txt')])
      expect(await changes.afterCommand()).toMatchObject([{ path: 'notes.txt', kind: 'deleted' }])
    })
  })
})

describe('moves', () => {
  /** Each leaves the files `a`, `b` and so on somewhere else, or replaces them. */
  const moves: Record<string, () => void> = {
    'one after the other': () => {
      renameSync(at('c.mov'), at('d.mov'))
      renameSync(at('b.mov'), at('c.mov'))
      renameSync(at('a.mov'), at('b.mov'))
    },
    'in a circle': () => {
      renameSync(at('a.mov'), at('spare'))
      renameSync(at('b.mov'), at('a.mov'))
      renameSync(at('c.mov'), at('b.mov'))
      renameSync(at('spare'), at('c.mov'))
    },
    'with something new at the old name': () => {
      renameSync(at('a.mov'), at('sub/a.mov'))
      put('a.mov', 'a preview')
    },
    'with a folder at the old name': () => {
      renameSync(at('a.mov'), at('spare'))
      mkdirSync(at('a.mov'))
      renameSync(at('spare'), at('a.mov/a.mov'))
    },
  }
  for (const [name, run] of Object.entries(moves)) {
    for (const copies of [true, false]) {
      it(`${name} are undone ${copies ? 'with' : 'without'} copies`, async () => {
        if (!copies) withoutCopies()
        for (const file of ['a', 'b', 'c']) put(`${file}.mov`, `film ${file}`)
        const before = all()
        await command(run)
        expect(await changes.summary()).toMatchObject({ partial: false })
        await changes.finish()
        expect((await undo()).skipped).toEqual([])
        expect(all()).toEqual(before)
      })
    }
  }

  it('over one that has no copy bring back the one that was moved', async () => {
    withoutCopies()
    put('a.mov', 'film a')
    put('b.mov', 'film b')
    await command(() => renameSync(at('a.mov'), at('b.mov')))
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: true })
    await changes.finish()
    expect((await undo()).skipped).toEqual(['b.mov'])
    expect(read('a.mov')).toBe('film a')
  })

  it('are followed through several commands and tools', async () => {
    withoutCopies()
    put('a.mov', 'film a')
    const before = all()
    await command(() => renameSync(at('a.mov'), at('b.mov')))
    expect(await move('b.mov', 'films/c.mov')).toMatchObject([
      { kind: 'moved', from: 'b.mov', path: 'films/c.mov' },
    ])
    await command(() => renameSync(at('films/c.mov'), at('sub/d.mov')))
    expect((await changes.summary()).changedFiles).toBe(1)
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
  })

  it('stay as they are, all of them, when the user changed one since', async () => {
    withoutCopies()
    put('a.mov', 'film a')
    put('b.mov', 'film b')
    await command(() => {
      renameSync(at('b.mov'), at('c.mov'))
      renameSync(at('a.mov'), at('b.mov'))
    })
    await changes.finish()
    put('c.mov', 'cut by the user')
    const now = all()
    expect((await undo()).skipped.sort()).toEqual(['a.mov', 'b.mov', 'c.mov'])
    expect(all()).toEqual(now)
  })

  it('by a tool take folders along, empty ones too', async () => {
    put('project/a.txt', 'a')
    mkdirSync(at('project/empty'))
    const before = all()
    const [from, to] = [at('project/a.txt'), at('new/a.txt')]
    await changes.begin([await changes.keep(from), await changes.keep(to)], true)
    renameSync(at('project'), at('new'))
    await changes.moved(
      new Map([[from, to]]),
      ['', '/empty'].map((path) => ({
        from: at(`project${path}`),
        to: at(`new${path}`),
        mode: 0o755,
      })),
    )
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
  })
})

describe('what someone else saves', () => {
  it('between two changes goes to the Trash, not away', async () => {
    await edit('notes.txt', 'two')
    put('notes.txt', 'an essay')
    await edit('notes.txt', 'three')
    put('notes.txt', 'another essay')
    await command(() => put('notes.txt', 'four'))
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(read('notes.txt')).toBe('one')
    expect(Object.values(trashed).sort()).toEqual(['an essay', 'another essay', 'four'])
  })

  it('in the place of a file that was moved keeps both', async () => {
    withoutCopies()
    put('a.mov', 'film a')
    await command(() => renameSync(at('a.mov'), at('b.mov')))
    await changes.finish()
    put('a.mov', 'mine')
    expect((await undo()).skipped.sort()).toEqual(['a.mov', 'b.mov'])
    expect([read('a.mov'), read('b.mov')]).toEqual(['mine', 'film a'])
  })
})

describe('between two ticks of the clock', () => {
  // Windows moves its clock on only every 16 ms, and a disk may note only seconds.
  const times = { 'of the computer': 1_798_235_526_199.25, 'of the disk': 1_798_235_526_000 }
  for (const [whose, time] of Object.entries(times)) {
    describe(whose, () => {
      beforeEach(() => {
        clock.still = time
        vi.spyOn(Date, 'now').mockReturnValue(time + 10)
      })
      afterEach(() => {
        clock.still = null
        vi.restoreAllMocks()
      })

      it('a change to as many letters is found and undone', async () => {
        expect(await command(() => put('notes.txt', 'two'))).toMatchObject([
          { path: 'notes.txt', kind: 'changed' },
        ])
        await changes.finish()
        expect((await undo()).skipped).toEqual([])
        expect(read('notes.txt')).toBe('one')
      })

      it('so is a file of the same size put in its place', async () => {
        for (const file of ['a', 'b', 'c']) put(`${file}.mov`, `film ${file}`)
        const before = all()
        await command(() => {
          renameSync(at('b.mov'), at('c.mov'))
          renameSync(at('a.mov'), at('b.mov'))
        })
        await changes.finish()
        expect((await undo()).skipped).toEqual([])
        expect(all()).toEqual(before)
      })
    })
  }
})

describe('when it ends in the middle', () => {
  it('of a command, what that did is found out and undone', async () => {
    put('gone.txt', 'gone')
    mkdirSync(at('empty'))
    const before = all()
    await edit('sub/keep.txt', 'kept')
    await changes.lookOver()
    await changes.commandStarts()
    put('notes.txt', 'two')
    put('made/new.txt', 'new')
    rmSync(at('gone.txt'))
    rmSync(at('empty'), { recursive: true })
    // Nothing more is heard of the process.
    expect(await savedChanges(store)).toEqual({ changedFiles: 4, partial: false })
    expect(await savedChanges(store)).toEqual({ changedFiles: 4, partial: false })
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
  })

  it('of a change by a tool, before or after it was made', async () => {
    for (const made of [false, true]) {
      changes = new ReplyChanges(folder, store, patch)
      await changes.begin([await changes.keep(at('notes.txt'))])
      if (made) put('notes.txt', 'half')
      expect((await savedChanges(store)).changedFiles).toBe(made ? 1 : 0)
      await undo()
      expect(read('notes.txt')).toBe('one')
    }
  })

  it('of an undo, the next one goes on from there', async () => {
    withoutCopies()
    put('a.mov', 'film a')
    put('b.mov', 'film b')
    const before = all()
    await command(() => {
      renameSync(at('b.mov'), at('c.mov'))
      renameSync(at('a.mov'), at('b.mov'))
      put('new.txt', 'new')
    })
    await changes.finish()
    // As it is when everything was put aside, and nothing put back yet.
    const record = JSON.parse(readFileSync(join(store, 'changes.json'), 'utf8'))
    writeFileSync(join(store, 'changes.json'), JSON.stringify({ ...record, aside: 'Undone' }))
    mkdirSync(at('Undone'))
    for (const file of ['b.mov', 'c.mov', 'new.txt']) renameSync(at(file), at(`Undone/${file}`))
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
    expect(trashed).toEqual({ 'new.txt': 'new' })
  })

  it('leaves the rest alone when the folder is not there now', async () => {
    await changes.lookOver()
    await changes.commandStarts()
    put('notes.txt', 'two')
    renameSync(folder, join(base, 'elsewhere'))
    expect((await savedChanges(store)).changedFiles).toBe(0)
    renameSync(join(base, 'elsewhere'), folder)
    expect((await savedChanges(store)).changedFiles).toBe(1)
  })
})

describe('what cannot all be kept', () => {
  it('is nothing on a Mac’s own disk, however large a file is', async () => {
    writeFileSync(at('large.mov'), Buffer.alloc(30 * 1024 * 1024, 1))
    expect(await changes.lookOver()).toBe(process.platform === 'darwin')
    await changes.commandStarts()
    rmSync(at('large.mov'))
    await changes.afterCommand()
    await changes.finish()
    expect((await undo()).skipped).toEqual(process.platform === 'darwin' ? [] : ['large.mov'])
    expect(existsSync(at('large.mov'))).toBe(process.platform === 'darwin')
  })

  it('is said before a command runs, and again after it', async () => {
    withoutCopies()
    expect(await changes.lookOver()).toBe(false)
    Object.assign(changes, { mostFiles: 1 })
    expect(await changes.lookOver()).toBe(false)
    await changes.commandStarts()
    put('notes.txt', 'two')
    expect(await changes.afterCommand()).toEqual([])
    expect(await changes.summary()).toEqual({ changedFiles: 0, partial: true })
    await changes.finish()
    expect(await savedChanges(store)).toEqual({ changedFiles: 0, partial: true })
  })

  it('does not keep what was there from being undone when a command makes very many files', async () => {
    Object.assign(changes, { mostFiles: 5 })
    await command(() => {
      put('notes.txt', 'two')
      rmSync(at('sub/keep.txt'))
      for (let number = 0; number < 10; number += 1) put(`many/${number}`, 'x')
    })
    expect((await changes.summary()).partial).toBe(true)
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(read('notes.txt')).toBe('one')
    expect(read('sub/keep.txt')).toBe('keep')
  })

  it('is known for each file before a tool changes it', async () => {
    withoutCopies()
    expect((await changes.keep(at('notes.txt'))).covered).toBe(false)
    expect((await changes.keep(at('new.txt'))).covered).toBe(true)
    await edit('new.txt', 'new')
    expect((await changes.keep(at('new.txt'))).covered).toBe(true) // its own work
    put('new.txt', 'by the user')
    expect((await changes.keep(at('new.txt'))).covered).toBe(false)
  })
})

describe('a change that fails', () => {
  it('leaves the file as it was, and nothing to undo', async () => {
    await changes.begin([await changes.keep(at('notes.txt'))])
    put('notes.txt', '')
    await changes.failed()
    expect(read('notes.txt')).toBe('one')
    expect((await changes.summary()).changedFiles).toBe(0)
    await changes.finish()
    expect(existsSync(store)).toBe(false)
  })
})

describe('names and permissions', () => {
  it('are undone when only the accents are written differently', async () => {
    const [composed, apart] = ['caf\u00e9.txt', 'cafe\u0301.txt']
    put(composed, 'menu')
    await command(() => renameSync(at(composed), at(apart)))
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(readdirSync(folder)).toContain(composed)
    expect(read(composed)).toBe('menu')
  })

  it.skipIf(process.platform === 'win32')('are put back for files and folders', async () => {
    const mode = (path: string) => (statSync(at(path)).mode & 0o777).toString(8)
    chmodSync(at('notes.txt'), 0o600)
    chmodSync(at('sub'), 0o700)
    await command(() => {
      chmodSync(at('notes.txt'), 0o666)
      chmodSync(at('sub'), 0o777)
      chmodSync(at('sub/keep.txt'), 0o755)
      put('sub/keep.txt', 'changed')
    })
    expect((await changes.summary()).changedFiles).toBe(2)
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect([mode('notes.txt'), mode('sub'), mode('sub/keep.txt')]).toEqual(['600', '700', '644'])
    expect(read('sub/keep.txt')).toBe('keep')
  })
})

describe('a folder that became something else', () => {
  it('is put back with what the agent and the user had in it', async () => {
    put('data/report.txt', 'first')
    const before = all()
    await edit('data/report.txt', 'by the agent')
    put('data/report.txt', 'by the user')
    await command(() => {
      rmSync(at('data'), { recursive: true })
      put('data', 'built')
    })
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
    expect(Object.values(trashed).sort()).toEqual(['built', 'by the user'])
  })

  it.skipIf(process.platform === 'win32')('even a link in a circle', async () => {
    put('data/report.txt', 'first')
    const before = all()
    await edit('data/report.txt', 'by the agent')
    await command(() => {
      rmSync(at('data'), { recursive: true })
      symlinkSync('data', at('data'))
    })
    await changes.finish()
    expect((await undo()).skipped).toEqual([])
    expect(all()).toEqual(before)
  })
})

/** Anything at all, many times. */
describe('at random', () => {
  /** The same numbers every time, from a seed. */
  const numbers = (seed: number) => () => {
    seed = (seed * 48271) % 2147483647
    return seed / 2147483647
  }
  const posix = process.platform !== 'win32'
  const FILES = ['a', 'b', 'd', 'd/a', 'd/b', 'd/e', 'd/e/a', 'f/a', 'f/b']
  const FOLDERS = ['d', 'd/e', 'f', 'g']

  /** Everything there is, with links as links and permissions. */
  const state = () =>
    Object.fromEntries(
      readdirSync(folder, { recursive: true, withFileTypes: true })
        .map((entry): [string, string] => {
          const full = join(entry.parentPath, entry.name)
          const path = full.slice(folder.length + 1).replaceAll('\\', '/')
          if (entry.isSymbolicLink()) return [path, `-> ${readlinkSync(full)}`]
          const mode = posix ? (statSync(full).mode & 0o777).toString(8) : ''
          return [path, `${mode} ${entry.isDirectory() ? '/' : readFileSync(full, 'utf8')}`]
        })
        .sort(([a], [b]) => (a < b ? -1 : 1)),
    )

  /** Whether this is a file, and not by way of a link. */
  const isFile = (path: string) => {
    try {
      return realpathSync.native(at(path)) === at(path) && statSync(at(path)).isFile()
    } catch {
      return false
    }
  }

  /** Something a command, or a person, does. It may not work out, as is usual. */
  const act = (next: () => number, text: string, only?: string[]) => {
    const pick = <T>(from: T[]): T => from[Math.floor(next() * from.length)] as T
    const [one, two, inside] = [pick(FILES), pick([...FILES, ...FOLDERS]), pick(FOLDERS)]
    const all = ['write', 'write', 'delete', 'move', 'move', 'clear', 'folder', 'link', 'mode']
    try {
      switch (pick(only ?? all)) {
        case 'write':
          return put(one, text)
        case 'delete':
          return unlinkSync(at(one))
        case 'move':
          mkdirSync(join(at(two), '..'), { recursive: true })
          if (only && existsSync(at(two))) return
          return renameSync(at(pick([one, inside])), at(two))
        case 'clear':
          return rmSync(at(two), { recursive: true })
        case 'folder':
          return mkdirSync(at(inside), { recursive: true })
        case 'link':
          return posix ? symlinkSync(one, at(two)) : undefined
        case 'mode':
          return posix ? chmodSync(at(two), pick([0o700, 0o755, 0o777])) : undefined
      }
    } catch {
      // There was nothing, or something else.
    }
  }

  const start = (next: () => number, copies: boolean) => {
    rmSync(folder, { recursive: true, force: true })
    rmSync(store, { recursive: true, force: true })
    mkdirSync(folder)
    trashed = {}
    for (let left = 8; left > 0; left -= 1) act(next, `${left} at first`)
    changes = new ReplyChanges(folder, store, patch)
    if (!copies) withoutCopies()
  }

  for (const copies of [true, false]) {
    it(
      `what there was comes back exactly, ${copies ? 'with' : 'without'} copies`,
      async () => {
        for (let seed = 1; seed <= SEEDS; seed += 1) {
          const next = numbers(seed)
          start(next, copies)
          const before = state()
          const acts = () => {
            for (let left = Math.floor(next() * 5); left >= 0; left -= 1) {
              act(next, `${seed} ${left}`, copies ? undefined : ['move', 'folder'])
            }
          }
          for (let step = 0; step < 5; step += 1) {
            const path = FILES[Math.floor(next() * FILES.length)] ?? 'a'
            if (next() < 0.7) await command(acts)
            else if (copies && isFile(path)) await edit(path, `edit ${step}`)
          }
          if (next() < 0.3) {
            // It ends in the middle of a last command.
            await changes.lookOver()
            await changes.commandStarts()
            acts()
            expect((await savedChanges(store)).partial, `seed ${seed}`).toBe(false)
          } else {
            expect((await changes.summary()).partial, `seed ${seed}`).toBe(false)
            await changes.finish()
          }
          expect((await undo()).skipped, `seed ${seed}`).toEqual([])
          expect(state(), `seed ${seed}`).toEqual(before)
        }
      },
      60_000 + SEEDS * 1000,
    )
  }

  it(
    'nothing the user saved is ever lost',
    async () => {
      for (let seed = 1; seed <= SEEDS; seed += 1) {
        const next = numbers(seed)
        start(next, true)
        /** What the user saved, as long as they did not replace it themselves. */
        const mine = new Set<string>()
        const save = (text: string) => {
          const path = FILES[Math.floor(next() * FILES.length)] ?? 'a'
          try {
            const old = existsSync(at(path)) ? read(path) : ''
            put(path, text)
            mine.delete(old)
            mine.add(text)
          } catch {
            // A folder is there, or a file where its folder would be.
          }
        }
        for (let step = 0; step < 5; step += 1) {
          if (next() < 0.7) save(`mine ${step}`)
          await command(() => {
            for (let left = Math.floor(next() * 4); left >= 0; left -= 1) {
              act(next, `${step} ${left}`)
            }
          })
        }
        if (next() < 0.5) save('mine at last')
        await changes.finish()
        await undo()
        // What could not be put back, such as where a link is now, can be tried again.
        const kept = existsSync(store)
          ? readdirSync(store).filter((name) => /^\d+$/.test(name))
          : []
        const left = [
          ...Object.values(state()),
          ...Object.values(trashed),
          ...kept.map((name) => readFileSync(join(store, name), 'utf8')),
        ].join('\n')
        const lost = [...mine].filter((text) => !new RegExp(`${text}$`, 'm').test(left))
        expect(lost, `seed ${seed}`).toEqual([])
      }
    },
    60_000 + SEEDS * 1000,
  )
})
