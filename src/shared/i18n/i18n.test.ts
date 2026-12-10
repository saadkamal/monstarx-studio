/// <reference types="vite/client" />

import { describe, expect, it } from 'vitest'
import { formatBytes } from '../format'
import { LOCALES, matchLocale, resolveLocale, setLocale, t, textDirection, translate } from '.'
import { MESSAGES } from './messages'
import { en } from './messages/en'

const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()

describe('translation', () => {
  it('fills placeholders and falls back to English', () => {
    expect(t('welcome.accept')).toBe('I understand')
    expect(t('language.systemDetail', { language: 'Deutsch' })).toBe('Currently Deutsch')
    // A language with no catalogue, or a catalogue missing an entry, shows English.
    expect(translate('ha', 'welcome.quit')).toBe(MESSAGES.ha?.['welcome.quit'] ?? 'Quit')
  })

  it('follows the active language', () => {
    const japanese = MESSAGES.ja
    if (!japanese) return
    setLocale('ja')
    try {
      expect(t('welcome.accept')).toBe(japanese['welcome.accept'])
    } finally {
      setLocale('en')
    }
  })
})

describe('right-to-left text', () => {
  it('isolates values, so names and numbers keep their own direction', () => {
    setLocale('ar')
    try {
      const text = t('language.systemDetail', { language: 'English' })
      expect(text).toContain('\u2068English\u2069')
      expect(formatBytes(335_380_496)).toBe('\u2068335 MB\u2069')
    } finally {
      setLocale('en')
    }
    expect(formatBytes(335_380_496)).toBe('335 MB')
  })
})

describe('language matching', () => {
  it('picks the first of the device languages the app has', () => {
    expect(matchLocale(['en-AU', 'fr-FR'])).toBe('en')
    expect(matchLocale(['nb-NO', 'de-CH', 'en'])).toBe('de')
    expect(matchLocale(['ja-JP'])).toBe('ja')
    expect(matchLocale(['xx'])).toBe('en')
    expect(matchLocale([])).toBe('en')
  })

  it('knows which Portuguese and which Chinese it has', () => {
    expect(matchLocale(['pt-PT'])).toBe('pt-BR')
    expect(matchLocale(['zh-Hans-CN'])).toBe('zh-CN')
    expect(matchLocale(['zh'])).toBe('zh-CN')
    // Traditional Chinese is not available, so the next language is used.
    expect(matchLocale(['zh-Hant-TW', 'ko-KR'])).toBe('ko')
    expect(matchLocale(['zh-HK'])).toBe('en')
  })

  it('lets a choice in Settings override the device', () => {
    expect(resolveLocale('system', ['sv-SE'])).toBe('sv')
    expect(resolveLocale('ar', ['sv-SE'])).toBe('ar')
    expect(textDirection('ar')).toBe('rtl')
    expect(textDirection('sv')).toBe('ltr')
  })
})

// Every catalogue file next to the English one, whether or not it is registered yet.
const files = import.meta.glob<Record<string, Record<string, string>>>('./messages/*.ts', {
  eager: true,
})
const catalogues = Object.entries(files)
  .filter(([path]) => !path.endsWith('/index.ts'))
  .map(([path, module]) => ({
    code: path.replace(/^.*\/(.+)\.ts$/, '$1'),
    messages: Object.values(module)[0] ?? {},
  }))

describe('catalogues', () => {
  it('exist for every language the app offers', () => {
    const offered = LOCALES.map((locale) => locale.code).filter((code) => code !== 'en')
    expect(catalogues.map((catalogue) => catalogue.code).sort()).toEqual([...offered].sort())
    expect(Object.keys(MESSAGES).sort()).toEqual(LOCALES.map((locale) => locale.code).sort())
  })

  it.each(catalogues)(
    '$code has every entry, with the placeholders of the English text',
    ({ messages }) => {
      expect(Object.keys(messages).sort()).toEqual(Object.keys(en).sort())
      for (const [key, english] of Object.entries(en)) {
        const text = messages[key] ?? ''
        expect(text.trim(), key).not.toBe('')
        expect(placeholders(text), key).toEqual(placeholders(english))
      }
    },
  )
})
