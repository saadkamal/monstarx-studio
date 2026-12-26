import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cloneAll, cloneNow } from './clone'

let base: string
const at = (name: string) => join(base, name)

beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'clone-')))
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

describe.skipIf(process.platform !== 'darwin')('clones', () => {
  it('are made of many files at once, whatever they are called', async () => {
    const names = [`it's "a" $name`, 'two\nlines', 'caf\u00e9', ...Array(2500).keys()].map(String)
    mkdirSync(at('from'))
    mkdirSync(at('to'))
    for (const name of names) writeFileSync(at(`from/${name}`), `in ${name}`)
    const pairs = names.map((name): [string, string] => [at(`from/${name}`), at(`to/${name}`)])
    expect(new Set(await cloneAll(pairs))).toEqual(new Set(['done']))
    for (const name of names) expect(readFileSync(at(`to/${name}`), 'utf8')).toBe(`in ${name}`)
  })

  it('replace nothing, follow no link, and say what failed', async () => {
    writeFileSync(at('file'), 'file')
    writeFileSync(at('there'), 'there')
    symlinkSync('file', at('link'))
    const pairs = [
      ['file', 'there'],
      ['link', 'a'],
      ['missing', 'b'],
      ['file', 'c'],
    ].map(([from = '', to = '']): [string, string] => [at(from), at(to)])
    expect(await cloneAll(pairs)).toEqual(['failed', 'failed', 'failed', 'done'])
    expect(readFileSync(at('there'), 'utf8')).toBe('there')
    expect(['a', 'b', 'c'].map((name) => existsSync(at(name)))).toEqual([false, false, true])
  })

  it('of a locked file can be deleted', () => {
    writeFileSync(at('locked'), 'x')
    execFileSync('/usr/bin/chflags', ['uchg', at('locked')])
    expect(cloneNow(at('locked'), at('copy'))).toBe('done')
    rmSync(at('copy'))
    execFileSync('/usr/bin/chflags', ['nouchg', at('locked')])
  })
})

it.skipIf(process.platform === 'darwin')('says when there are none', async () => {
  expect(await cloneAll([['a', 'b']])).toEqual(['never'])
  expect(cloneNow('a', 'b')).toBe('never')
})
