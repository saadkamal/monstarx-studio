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
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ReplyChanges, savedChanges, undoChanges } from './changes'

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

const at = (path: string) => join(folder, ...path.split('/'))
const read = (path: string) => readFileSync(at(path), 'utf8')
function put(path: string, text: string): void {
  mkdirSync(join(at(path), '..'), { recursive: true })
  writeFileSync(at(path), text)
}
/** Changes a file the way a file tool does. */
async function edit(path: string, text: string) {
  const earlier = existsSync(at(path)) ? { text: read(path) } : null
  await changes.before(at(path))
  put(path, text)
  return changes.after(at(path), earlier)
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
    await expect(undo(store, join(folder, 'sub'))).rejects.toThrow(/nothing to undo/)
    expect(read('notes.txt')).toBe('two')
  })

  it('keeps nothing for a reply that changed nothing', async () => {
    await changes.beforeCommand()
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
    await changes.beforeCommand()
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
    await changes.beforeCommand()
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
    await changes.beforeCommand()
    put('node_modules/x/index.js', 'x')
    put('.git/HEAD', 'ref')
    put('notes.txt', 'one')
    expect(await changes.afterCommand()).toEqual([])
  })

  it('restores a file whose name only changed its capitals', async () => {
    put('README.MD', 'readme')
    put('Docs/a.txt', 'a')
    await changes.beforeCommand()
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
    Object.assign(changes, { copy: async () => null })
    put('video.mov', 'much')
    put('project/node_modules/x/index.js', 'x')
    put('project/a.txt', 'a')
    await changes.beforeCommand()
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
    await changes.beforeCommand()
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
    await changes.beforeCommand()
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
    await changes.beforeCommand()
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
    await changes.beforeCommand()
    renameSync(at('notes.txt'), at('sub/notes.txt'))
    rmSync(at('sub/keep.txt'))
    await changes.afterCommand()
    expect(await changes.summary()).toEqual({ changedFiles: 2, partial: false })
    expect(await savedChanges(store)).toBe(2)
  })

  describe.skipIf(process.platform === 'win32')('with links and pipes', () => {
    it('writes nowhere but in the folder when it undoes', async () => {
      const outside = join(base, 'outside')
      mkdirSync(outside)
      writeFileSync(join(outside, 'mine.txt'), 'mine')
      put('d/evil.txt', 'evil')
      await changes.beforeCommand()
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
      await changes.beforeCommand()
      unlinkSync(at('link'))
      expect(await changes.afterCommand()).toMatchObject([{ path: 'link', kind: 'deleted' }])
      await changes.finish()
      await undo()
      expect(readlinkSync(at('link'))).toBe('notes.txt')
    })

    it('does not wait for a pipe in the place of a file', async () => {
      await changes.beforeCommand()
      rmSync(at('notes.txt'))
      execFileSync('mkfifo', [at('notes.txt')])
      expect(await changes.afterCommand()).toMatchObject([{ path: 'notes.txt', kind: 'deleted' }])
    })
  })
})
