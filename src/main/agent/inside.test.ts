import {
  chmodSync,
  existsSync,
  linkSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  copyIn,
  copyOut,
  deleteInside,
  linkInside,
  makeFolderInside,
  moveInside,
  readInside,
  streamInside,
  writeInside,
} from './inside'

let base: string
let folder: string
let elsewhere: string
const before = process.cwd()

beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'inside-')))
  folder = join(base, 'work')
  elsewhere = join(base, 'elsewhere')
  mkdirSync(join(folder, 'sub'), { recursive: true })
  mkdirSync(elsewhere)
  writeFileSync(join(elsewhere, 'file.txt'), 'secret')
})
afterEach(() => {
  expect(process.cwd()).toBe(before)
  rmSync(base, { recursive: true, force: true })
})

describe('files in the folder', () => {
  it('are read, written, copied, moved and deleted', async () => {
    const full = join(folder, 'sub', 'a.txt')
    writeInside(full, 'one')
    writeInside(full, 'more')
    expect((await readInside(full)).toString()).toBe('more')
    const parts: Buffer[] = []
    for await (const part of streamInside(full)) parts.push(part as unknown as Buffer)
    expect(Buffer.concat(parts).toString()).toBe('more')

    await copyOut(full, join(base, 'copy'))
    expect(readFileSync(join(base, 'copy'), 'utf8')).toBe('more')
    expect(makeFolderInside(folder, join(folder, 'x', 'y'))).toEqual([
      join(folder, 'x'),
      join(folder, 'x', 'y'),
    ])
    moveInside(folder, full, join(folder, 'x', 'y', 'b.txt'))
    expect(existsSync(full)).toBe(false)
    copyIn(join(base, 'copy'), full)
    deleteInside(join(folder, 'x', 'y', 'b.txt'))
    expect(readdirSync(join(folder, 'x', 'y'))).toEqual([])
    expect(readFileSync(full, 'utf8')).toBe('more')
    expect(readdirSync(folder).sort()).toEqual(['sub', 'x'])
  })

  it('are never written over by a copy or a file that was to be new', () => {
    writeFileSync(join(folder, 'a.txt'), 'mine')
    writeFileSync(join(base, 'copy'), 'old')
    expect(() => copyIn(join(base, 'copy'), join(folder, 'a.txt'))).toThrow()
    expect(() => writeInside(join(folder, 'a.txt'), 'new', 0o644)).toThrow()
    expect(readFileSync(join(folder, 'a.txt'), 'utf8')).toBe('mine')
  })
})

describe('a file with a second name', () => {
  it('is changed under the one it is written by, and only there', () => {
    const [full, other] = [join(folder, 'a.txt'), join(elsewhere, 'file.txt')]
    linkSync(other, full)
    if (process.platform !== 'win32') chmodSync(other, 0o600)
    writeInside(full, 'new')
    expect(readFileSync(full, 'utf8')).toBe('new')
    expect(readFileSync(other, 'utf8')).toBe('secret')
    expect(statSync(full).mode).toBe(statSync(other).mode)
    expect(readdirSync(folder).sort()).toEqual(['a.txt', 'sub'])
  })
})

describe('moving', () => {
  it('never replaces a file, but changes the capitals of a name', () => {
    writeFileSync(join(folder, 'a.txt'), 'a')
    writeFileSync(join(folder, 'b.txt'), 'b')
    const move = (name: string) => () =>
      moveInside(folder, join(folder, 'a.txt'), join(folder, name))
    expect(move('b.txt')).toThrow('already exists')
    move('A.txt')()
    expect(readdirSync(folder).sort()).toEqual(['A.txt', 'b.txt', 'sub'])
    // Two names of one file are two files to whoever sees them.
    linkSync(join(folder, 'b.txt'), join(folder, 'c.txt'))
    expect(() => moveInside(folder, join(folder, 'b.txt'), join(folder, 'c.txt'))).toThrow()
    expect(readdirSync(folder)).toContain('b.txt')
  })
})

describe('a link to a folder', () => {
  it('can be put back by anyone, on Windows too', () => {
    linkInside(join(folder, 'link'), elsewhere)
    expect(readFileSync(join(folder, 'link', 'file.txt'), 'utf8')).toBe('secret')
  })
})

describe.skipIf(process.platform === 'win32')('a link that leads out of the folder', () => {
  it('is not followed as the file itself', async () => {
    const link = join(folder, 'link.txt')
    symlinkSync(join(elsewhere, 'file.txt'), link)
    await expect(readInside(link)).rejects.toThrow()
    expect(() => writeInside(link, 'x')).toThrow()
    await expect(copyOut(link, join(base, 'copy'))).rejects.toThrow()
    expect(existsSync(join(base, 'copy'))).toBe(false)
    deleteInside(link)
    expect(readFileSync(join(elsewhere, 'file.txt'), 'utf8')).toBe('secret')
  })

  it('is not followed in the place of a folder on the way', async () => {
    // As if it had been put there after the path was checked.
    rmSync(join(folder, 'sub'), { recursive: true })
    symlinkSync(elsewhere, join(folder, 'sub'))
    writeFileSync(join(folder, 'a.txt'), 'a')
    const full = join(folder, 'sub', 'file.txt')
    await expect(readInside(full)).rejects.toThrow('replaced')
    expect(() => writeInside(full, 'x')).toThrow('replaced')
    expect(() => deleteInside(full)).toThrow('replaced')
    expect(() => makeFolderInside(folder, join(folder, 'sub', 'new'))).toThrow('replaced')
    expect(() => moveInside(folder, full, join(folder, 'taken'))).toThrow('replaced')
    // The file it could not take there is back in its place.
    const target = join(folder, 'sub', 'out.txt')
    expect(() => moveInside(folder, join(folder, 'a.txt'), target)).toThrow('replaced')
    expect(readFileSync(join(folder, 'a.txt'), 'utf8')).toBe('a')
    expect(readdirSync(elsewhere)).toEqual(['file.txt'])
    expect(statSync(join(elsewhere, 'file.txt')).size).toBe(6)
  })
})
