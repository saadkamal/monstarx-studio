/** The languages the app is available in. */

export const LOCALES = [
  { code: 'en', name: 'English', englishName: 'English' },
  { code: 'ja', name: '日本語', englishName: 'Japanese' },
  { code: 'zh-CN', name: '简体中文', englishName: 'Chinese (Simplified)' },
  { code: 'ko', name: '한국어', englishName: 'Korean' },
  { code: 'es', name: 'Español', englishName: 'Spanish' },
  { code: 'pt-BR', name: 'Português (Brasil)', englishName: 'Portuguese (Brazil)' },
  { code: 'fr', name: 'Français', englishName: 'French' },
  { code: 'de', name: 'Deutsch', englishName: 'German' },
  { code: 'it', name: 'Italiano', englishName: 'Italian' },
  { code: 'nl', name: 'Nederlands', englishName: 'Dutch' },
  { code: 'sv', name: 'Svenska', englishName: 'Swedish' },
  { code: 'da', name: 'Dansk', englishName: 'Danish' },
  { code: 'et', name: 'Eesti', englishName: 'Estonian' },
  { code: 'lb', name: 'Lëtzebuergesch', englishName: 'Luxembourgish' },
  { code: 'mt', name: 'Malti', englishName: 'Maltese' },
  { code: 'ru', name: 'Русский', englishName: 'Russian' },
  { code: 'ar', name: 'العربية', englishName: 'Arabic' },
  { code: 'hi', name: 'हिन्दी', englishName: 'Hindi' },
  { code: 'bn', name: 'বাংলা', englishName: 'Bengali' },
  { code: 'ta', name: 'தமிழ்', englishName: 'Tamil' },
  { code: 'th', name: 'ไทย', englishName: 'Thai' },
  { code: 'vi', name: 'Tiếng Việt', englishName: 'Vietnamese' },
  { code: 'id', name: 'Bahasa Indonesia', englishName: 'Indonesian' },
  { code: 'ms', name: 'Bahasa Melayu', englishName: 'Malay' },
  { code: 'sw', name: 'Kiswahili', englishName: 'Swahili' },
  { code: 'ha', name: 'Hausa', englishName: 'Hausa' },
] as const

export type LocaleCode = (typeof LOCALES)[number]['code']

/** A language choice in Settings: one language, or whatever the device uses. */
export type LanguageSetting = LocaleCode | 'system'

export const DEFAULT_LOCALE: LocaleCode = 'en'

/** Languages written from right to left; the whole layout mirrors for them. */
const RIGHT_TO_LEFT: ReadonlySet<LocaleCode> = new Set<LocaleCode>(['ar'])

export function isLocaleCode(value: unknown): value is LocaleCode {
  return LOCALES.some((locale) => locale.code === value)
}

export function textDirection(locale: LocaleCode): 'ltr' | 'rtl' {
  return RIGHT_TO_LEFT.has(locale) ? 'rtl' : 'ltr'
}

/**
 * Picks the app language for a device, given its languages in order of
 * preference as BCP 47 tags (`pt-PT`, `zh-Hans-CN`, `en-AU`).
 */
export function matchLocale(preferred: readonly string[]): LocaleCode {
  for (const tag of preferred) {
    const match = matchTag(tag)
    if (match) return match
  }
  return DEFAULT_LOCALE
}

function matchTag(tag: string): LocaleCode | null {
  const [language = '', ...rest] = tag.toLowerCase().split(/[-_]/)
  if (language === 'zh') {
    // Only Simplified Chinese is available. A reader of Traditional Chinese
    // gets the next language on their list instead of the wrong script.
    const traditional = rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part))
    return traditional ? null : 'zh-CN'
  }
  // Brazilian Portuguese serves every Portuguese speaker better than English.
  if (language === 'pt') return 'pt-BR'
  return LOCALES.find((locale) => locale.code.toLowerCase() === language)?.code ?? null
}

/** The language to show: the one chosen in Settings, or the device's. */
export function resolveLocale(
  setting: LanguageSetting,
  deviceLanguages: readonly string[],
): LocaleCode {
  return setting === 'system' ? matchLocale(deviceLanguages) : setting
}
