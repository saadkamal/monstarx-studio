import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { FolderGuard } from './guard'

let base: string
let folder: string
let guard: FolderGuard
/** Making a link needs a right that Windows accounts often lack. */
const links = process.platform !== 'win32'

beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'guard-')))
  folder = join(base, 'work')
  mkdirSync(join(folder, 'notes'), { recursive: true })
  writeFileSync(join(folder, 'notes', 'a.txt'), 'a')
  writeFileSync(join(base, 'secret.txt'), 'secret')
  mkdirSync(join(base, 'work-two'))
  guard = new FolderGuard(folder)
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

describe('FolderGuard', () => {
  it('accepts paths in the folder, relative or absolute, existing or not', () => {
    expect(guard.toRead('notes/a.txt')).toBe(join(folder, 'notes', 'a.txt'))
    expect(guard.toRead(join(folder, 'notes', 'a.txt'))).toBe(join(folder, 'notes', 'a.txt'))
    expect(guard.toRead('.')).toBe(folder)
    expect(guard.toChange('new/deep/b.txt')).toBe(join(folder, 'new', 'deep', 'b.txt'))
  })

  it.runIf(links)('takes a full path without its first slash for what it is', () => {
    const full = join(folder, 'notes', 'a.txt')
    expect(guard.toRead(full.slice(1))).toBe(full)
    // Any other is a path in the folder, as it says.
    const outside = join(base, 'secret.txt').slice(1)
    expect(guard.toRead(outside)).toBe(join(folder, outside))
  })

  it('refuses paths outside it, however they are written', () => {
    for (const path of [
      '../secret.txt',
      'notes/../../secret.txt',
      join(base, 'secret.txt'),
      join(base, 'work-two', 'x'),
      '~/.ssh/id_rsa',
      base,
    ]) {
      expect(() => guard.toRead(path), path).toThrow(/outside the folder/)
      expect(() => guard.toChange(path), path).toThrow(/outside the folder/)
    }
  })

  it.runIf(links)('does not follow a link out of the folder', () => {
    symlinkSync(base, join(folder, 'up'))
    symlinkSync(join(base, 'secret.txt'), join(folder, 'link.txt'))
    expect(() => guard.toRead('up/secret.txt')).toThrow(/outside the folder/)
    expect(() => guard.toChange('up/new.txt')).toThrow(/outside the folder/)
    expect(() => guard.toRead('link.txt')).toThrow(/outside the folder/)
  })

  it.runIf(links)('refuses a link to something that is not there', () => {
    symlinkSync(join(base, 'not-yet.txt'), join(folder, 'dangling.txt'))
    expect(() => guard.toChange('dangling.txt')).toThrow(/leads nowhere/)
  })

  it('does not change what belongs to Git, which runs programs named there', () => {
    expect(() => guard.toChange('.git')).toThrow(/belongs to Git/)
    expect(() => guard.toChange('.git/hooks/pre-commit')).toThrow(/belongs to Git/)
    expect(() => guard.toChange('.GIT/Config')).toThrow(/belongs to Git/)
    expect(() => guard.toChange('sub/.git/hooks/post-checkout')).toThrow(/belongs to Git/)
    expect(guard.toChange('.gitignore')).toBe(join(folder, '.gitignore'))
    expect(guard.toRead('.git/config')).toBe(join(folder, '.git', 'config'))
  })

  it('makes no repository under another name, and changes none', () => {
    expect(() => guard.toChange('project.git/config')).toThrow(/belongs to Git/)
    for (const name of ['HEAD', 'notes/Head']) {
      expect(() => guard.checkName(guard.toChange(name)), name).toThrow(/Git uses/)
    }
    expect(guard.toChange('config')).toBe(join(folder, 'config'))
    writeFileSync(join(folder, 'notes', 'HEAD'), 'ref: refs/heads/main')
    for (const name of ['config', 'hooks/pre-commit', 'objects', 'refs/heads', 'commondir']) {
      expect(() => guard.toChange(`notes/${name}`), name).toThrow(/belongs to Git/)
    }
    expect(guard.toChange('notes/a.txt')).toBe(join(folder, 'notes', 'a.txt'))
  })

  it('does not change the chosen folder itself', () => {
    expect(() => guard.toChange('.')).toThrow(/chosen folder itself/)
  })

  it('reads, but does not change, the further folders it was given', () => {
    const wider = new FolderGuard(folder, [join(base, 'work-two')])
    expect(wider.toRead(join(base, 'work-two', 'out.txt'))).toBe(join(base, 'work-two', 'out.txt'))
    expect(() => wider.toChange(join(base, 'work-two', 'out.txt'))).toThrow(/outside the folder/)
  })

  it('shows paths relative to the folder', () => {
    expect(guard.show(join(folder, 'notes', 'a.txt'))).toBe('notes/a.txt')
    expect(guard.show(folder)).toBe('.')
  })
})
