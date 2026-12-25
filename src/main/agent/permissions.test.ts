import { describe, expect, it } from 'vitest'
import { type Action, asksFirst, grantFor } from './permissions'

const files: Action = { type: 'files' }
const command = (access: 'folder' | 'internet' | 'full', text = 'npm test'): Action => ({
  type: 'command',
  access,
  command: text,
})
const connector: Action = { type: 'connector', tool: 'mail__send' }

describe('asksFirst', () => {
  it('asks before everything by default', () => {
    for (const action of [files, command('folder'), command('full'), connector]) {
      expect(asksFirst(action, 'ask')).toBe(true)
    }
  })

  it('works alone only on what stays in the folder', () => {
    expect(asksFirst(files, 'auto')).toBe(false)
    expect(asksFirst(command('folder'), 'auto')).toBe(false)
    expect(asksFirst(command('internet'), 'auto')).toBe(true)
    expect(asksFirst(command('full'), 'auto')).toBe(true)
    expect(asksFirst(connector, 'auto')).toBe(true)
  })
})

describe('grantFor', () => {
  it('covers commands kept to the folder together, and unlimited ones word for word', () => {
    expect(grantFor(command('folder', 'a'))).toBe(grantFor(command('folder', 'b')))
    expect(grantFor(command('internet', 'a'))).not.toBe(grantFor(command('folder', 'a')))
    expect(grantFor(command('full', 'a'))).not.toBe(grantFor(command('full', 'b')))
    expect(grantFor(connector)).toBe('connector:mail__send')
  })
})
