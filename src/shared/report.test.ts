import { describe, expect, it } from 'vitest'
import { buildReport, REPORT_REPLY_CHARS, reportLink, reportText } from './report'

const details = {
  prompt: 'What was wrong with this reply?',
  model: 'Qwen3-0.6B-Q4_K_M',
  version: '0.4.0',
  platform: 'win32' as const,
  store: 'windows' as const,
  reply: '  Paris is the capital of France.  ',
}

describe('reporting a reply', () => {
  it('asks the user first, then gives the details in English', () => {
    const report = buildReport(details)
    expect(report.subject).toBe('MonstarX Studio: a reported reply')
    expect(report.body).toBe(
      [
        'What was wrong with this reply?',
        '',
        '',
        '———',
        'Model: Qwen3-0.6B-Q4_K_M',
        'App: MonstarX Studio 0.4.0 (Windows, Microsoft Store)',
        'Reply:',
        'Paris is the capital of France.',
      ].join('\n'),
    )
  })

  it('says where a copy from GitHub runs, and when no model is loaded', () => {
    const body = buildReport({ ...details, platform: 'darwin', store: null, model: null }).body
    expect(body).toContain('App: MonstarX Studio 0.4.0 (macOS)')
    expect(body).toContain('Model: none loaded')
  })

  it('cuts a long reply short, so the link stays openable', () => {
    const body = buildReport({ ...details, reply: 'a'.repeat(REPORT_REPLY_CHARS * 3) }).body
    expect(body.endsWith(`${'a'.repeat(REPORT_REPLY_CHARS)}…`)).toBe(true)
  })

  it('makes a mailto link whose parts survive any text', () => {
    const report = buildReport({ ...details, reply: 'Tom & Jerry? 50% off = #1\nNext line' })
    const link = reportLink('support@example.com', report)
    expect(link.startsWith('mailto:support@example.com?subject=')).toBe(true)
    const query = new URLSearchParams(link.slice(link.indexOf('?') + 1))
    expect(query.get('subject')).toBe(report.subject)
    expect(query.get('body')).toBe(report.body)
  })

  it('reads as an email when copied', () => {
    const text = reportText('support@example.com', buildReport(details))
    expect(
      text.startsWith('To: support@example.com\nSubject: MonstarX Studio: a reported reply\n\n'),
    ).toBe(true)
  })
})
