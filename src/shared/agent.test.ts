import { describe, expect, it } from 'vitest'
import { changedFiles, revealHidden } from './agent'
import type { AgentItem, FileChange } from './types'

const step = (changes: Partial<FileChange>[], status: 'done' | 'failed' = 'done'): AgentItem => ({
  kind: 'step',
  id: 'x',
  step: 'write',
  subject: '',
  status,
  output: '',
  changes: changes.map((change) => ({
    path: 'a',
    kind: 'changed',
    added: 0,
    removed: 0,
    diff: null,
    ...change,
  })),
  seconds: 0,
})

describe('what a reply changed', () => {
  it('counts each file once, as it was left', () => {
    expect(
      changedFiles([
        step([{ path: 'a' }, { path: 'b', kind: 'created' }]),
        step([{ path: 'a' }]),
        step([{ path: 'c' }], 'failed'),
      ]),
    ).toEqual([
      { path: 'a', deleted: false },
      { path: 'b', deleted: false },
    ])
  })

  it('has deleted files too, except those it made itself', () => {
    expect(
      changedFiles([
        step([{ path: 'new', kind: 'created' }]),
        step([
          { path: 'new', kind: 'deleted' },
          { path: 'old', kind: 'deleted' },
        ]),
      ]),
    ).toEqual([{ path: 'old', deleted: true }])
  })

  it('follows a file to its new name', () => {
    const moved = step([{ path: 'b', from: 'a', kind: 'moved' }])
    expect(changedFiles([step([{ path: 'a' }]), moved])).toEqual([{ path: 'b', deleted: false }])
    // Made, renamed and deleted: nothing is left of it.
    expect(
      changedFiles([
        step([{ path: 'a', kind: 'created' }]),
        moved,
        step([{ path: 'b', kind: 'deleted' }]),
      ]),
    ).toEqual([])
  })
})

describe('text the user decides on', () => {
  it('shows what would hide in it', () => {
    expect(revealHidden('rm a\u202Etxt.exe\u0007')).toBe('rm a\\u{202E}txt.exe\\u{7}')
    expect(revealHidden('echo a\r\nb')).toBe('echo a\\u{D}\nb')
    expect(revealHidden('ls\u200B')).toBe('ls\\u{200B}')
    expect(revealHidden('a\u200Db')).toBe('a\\u{200D}b')
  })

  it('leaves languages and emoji as they are', () => {
    for (const text of [
      'one\n\ttwo',
      'می\u200Cخواهم.txt',
      '👨\u200D👩\u200D👧 ünïcode',
      '日本語',
    ]) {
      expect(revealHidden(text)).toBe(text)
    }
  })
})
