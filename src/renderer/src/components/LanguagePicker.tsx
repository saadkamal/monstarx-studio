/** Chooses the app's language: a button that opens a searchable list of every language. */

import { type LanguageSetting, LOCALES, type LocaleCode, matchLocale, t } from '@shared/i18n'
import clsx from 'clsx'
import { Check, ChevronDown, Globe, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { setLanguage, useStudio } from '../state/store'
import { Button } from './ui'

export function LanguagePicker() {
  const [open, setOpen] = useState(false)
  const locale = useStudio((state) => state.locale)
  const current = LOCALES.find((language) => language.code === locale)
  return (
    <>
      <Button
        aria-haspopup="dialog"
        aria-label={t('language.choose')}
        onClick={() => setOpen(true)}
      >
        <Globe size={14} className="text-soft" />
        <span lang={locale}>{current?.name}</span>
        <ChevronDown size={13} className="text-soft" />
      </Button>
      {open && <LanguageList onClose={() => setOpen(false)} />}
    </>
  )
}

function LanguageList({ onClose }: { onClose: () => void }) {
  const setting = useStudio((state) => state.settings.language)
  const deviceLanguages = useStudio((state) => state.app?.deviceLanguages ?? [])
  const [query, setQuery] = useState('')
  const search = useRef<HTMLInputElement>(null)

  useEffect(() => {
    search.current?.focus()
    // This list opens over another dialog; Escape should close only the list.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopImmediatePropagation()
      onClose()
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [onClose])

  const choose = (language: LanguageSetting) => {
    onClose()
    void setLanguage(language)
  }

  const deviceLocale = matchLocale(deviceLanguages)
  const deviceLanguage = LOCALES.find((language) => language.code === deviceLocale)
  const wanted = query.trim().toLowerCase()
  const matches = LOCALES.filter(
    (language) =>
      language.name.toLowerCase().includes(wanted) ||
      language.englishName.toLowerCase().includes(wanted) ||
      language.code.toLowerCase() === wanted,
  )

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/25 p-6"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('language.choose')}
        className="flex max-h-full w-full max-w-[560px] animate-pop-in flex-col overflow-hidden rounded-2xl bg-raised shadow-menu"
      >
        <div className="p-3 pb-2">
          <label className="flex h-10 items-center gap-2.5 rounded-xl border border-edge px-3 transition-colors focus-within:border-faint">
            <Search size={15} className="shrink-0 text-soft" />
            <input
              ref={search}
              type="search"
              aria-label={t('language.search')}
              placeholder={t('language.search')}
              className="selectable h-full min-w-0 flex-1 bg-transparent text-[14px] outline-none"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <div className="overflow-y-auto px-3 pb-3">
          {wanted === '' && (
            <LanguageOption
              selected={setting === 'system'}
              name={t('language.system')}
              detail={t('language.systemDetail', { language: deviceLanguage?.name ?? 'English' })}
              onSelect={() => choose('system')}
            />
          )}
          <div className="grid grid-cols-2 gap-x-1">
            {matches.map((language) => (
              <LanguageOption
                key={language.code}
                lang={language.code}
                selected={setting === language.code}
                name={language.name}
                detail={language.englishName}
                onSelect={() => choose(language.code)}
              />
            ))}
          </div>
          {matches.length === 0 && (
            <p className="px-3 py-6 text-center text-soft">{t('language.noMatch', { query })}</p>
          )}
        </div>
      </div>
    </div>
  )
}

interface LanguageOptionProps {
  /** The language the name is written in, so it is drawn in the right script. */
  lang?: LocaleCode
  selected: boolean
  name: string
  detail: string
  onSelect: () => void
}

function LanguageOption({ lang, selected, name, detail, onSelect }: LanguageOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={clsx(
        'flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition-colors duration-150',
        selected ? 'bg-hover' : 'hover:bg-hover',
      )}
    >
      <span className="min-w-0 flex-1">
        <span lang={lang} className="block truncate font-medium text-[14px]">
          {name}
        </span>
        <span className="block truncate text-soft">{detail}</span>
      </span>
      {selected && <Check size={15} className="shrink-0 text-soft" />}
    </button>
  )
}
