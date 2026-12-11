/** About the app and its makers, and the disclaimer that comes with it. */

import { ABOUT } from '@shared/about'
import { getLocale, t } from '@shared/i18n'
import type { ReactNode } from 'react'
import { disclaimerBody } from '../lib/disclaimer'
import { type AboutPage, openAbout, useStudio } from '../state/store'
import { Markdown } from './Markdown'
import { Button, Dialog, Segmented } from './ui'

/** Called during render, so the labels are in the app's current language. */
function pageOptions(): { value: AboutPage; label: string }[] {
  return [
    { value: 'about', label: t('about.pageAbout') },
    { value: 'disclaimer', label: t('about.pageDisclaimer') },
  ]
}

export function AboutDialog() {
  const page = useStudio((state) => state.aboutPage)
  if (!page) return null
  return (
    <Dialog
      title={t('about.title')}
      onClose={closeAbout}
      header={
        <div className="w-52">
          <Segmented
            label={t('about.pages')}
            value={page}
            options={pageOptions()}
            onChange={openAbout}
          />
        </div>
      }
    >
      {page === 'about' ? <About /> : <Disclaimer />}
    </Dialog>
  )
}

function closeAbout(): void {
  openAbout(null)
}

function About() {
  const version = useStudio((state) => state.app?.version)
  const store = useStudio((state) => state.app?.store ?? null)
  return (
    <div className="px-6 pt-6 pb-5">
      <div className="flex items-center gap-4">
        <Logo size={56} />
        <div>
          <h2 className="font-semibold text-[19px] tracking-[-0.01em]">MonstarX Studio</h2>
          <p className="text-soft tabular-nums">{t('about.version', { version: version ?? '' })}</p>
        </div>
      </div>

      <p className="selectable mt-5 text-[14px] leading-relaxed">{t('about.summary')}</p>
      <p className="selectable mt-3 text-[14px] text-soft leading-relaxed">
        {t('about.openSource', { license: ABOUT.license })}
      </p>

      <dl className="mt-5 overflow-hidden rounded-xl border border-edge">
        <Credit label={t('about.author')} value={ABOUT.author.name}>
          {ABOUT.author.links.map((link) => (
            <ExternalLink key={link.label} href={link.url}>
              {link.label}
            </ExternalLink>
          ))}
        </Credit>
        <Credit label={t('about.company')} value={ABOUT.company.name}>
          <ExternalLink href={ABOUT.company.url}>{ABOUT.company.site}</ExternalLink>
        </Credit>
        <Credit label={t('about.source')} value={t('about.sourceValue')}>
          <ExternalLink href={ABOUT.projectUrl}>{t('about.viewOnGitHub')}</ExternalLink>
        </Credit>
        <Credit label={t('about.privacy')} value={t('about.privacyValue')}>
          <ExternalLink href={ABOUT.privacyUrl}>{t('about.privacyPolicy')}</ExternalLink>
        </Credit>
      </dl>

      <div className="mt-5 flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
        <p className="min-w-0 flex-1 text-[13px] text-soft leading-snug">
          {store ? t('about.responsibilityStore') : t('about.responsibility')}
        </p>
        <Button onClick={() => openAbout('disclaimer')}>{t('about.readDisclaimer')}</Button>
      </div>
    </div>
  )
}

function Disclaimer() {
  const store = useStudio((state) => state.app?.store ?? null)
  return (
    <div className="px-6 py-5">
      {getLocale() !== 'en' && <p className="mb-4 text-soft">{t('welcome.englishOnly')}</p>}
      {/* The legal text is in English whatever the app's language. */}
      <div lang="en" dir="ltr" className="[&_.markdown]:text-[13.5px] [&_.markdown]:leading-[1.6]">
        <Markdown text={disclaimerBody(store)} />
      </div>
    </div>
  )
}

function Credit({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center gap-3 border-edge border-t px-4 py-2 first:border-t-0">
      <dt className="w-20 shrink-0 text-soft">{label}</dt>
      <dd className="selectable min-w-0 flex-1 font-medium">{value}</dd>
      <dd className="flex shrink-0 gap-3">{children}</dd>
    </div>
  )
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="cursor-pointer text-soft underline decoration-edge underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
    >
      {children}
    </a>
  )
}

/** A quiet line for the screens where a model is chosen, pointing at the disclaimer. */
export function DisclaimerNote() {
  const store = useStudio((state) => state.app?.store ?? null)
  return (
    <p className="mx-auto mt-10 max-w-sm text-center text-[12px] text-faint leading-relaxed">
      {store ? t('disclaimerNote.textStore') : t('disclaimerNote.text')}{' '}
      <button
        type="button"
        className="underline decoration-edge underline-offset-2 transition-colors hover:text-soft"
        onClick={() => openAbout('disclaimer')}
      >
        {t('disclaimerNote.link')}
      </button>
    </p>
  )
}

/** The X of the MonstarX mark, as four bars around an open centre. */
const MARK =
  'M29.3493 25.3568L20.5472 16.5546L16.5546 20.5472L25.3568 29.3493L29.3493 25.3568ZM8.76813 12.7607L12.7607 8.76813L3.99257 0L0 3.99257L8.76813 12.7607ZM9.03679e-07 25.3568L8.8024 16.5543L12.795 20.5469L3.99257 29.3493L9.03679e-07 25.3568ZM20.5814 12.7605L16.5889 8.7679L25.3568 0L29.3493 3.99257L20.5814 12.7605Z'
/** The mark is drawn on a 30-unit grid and fills half of the tile. */
const MARK_SIZE = 29.3493
const TILE = 64
const MARK_SCALE = TILE / 2 / MARK_SIZE

/** The app icon: the white MonstarX mark on a black tile. */
export function Logo({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${TILE} ${TILE}`}
      role="img"
      aria-label="MonstarX"
    >
      <rect width={TILE} height={TILE} rx="14.5" fill="#1c1c1c" />
      <rect
        x="0.5"
        y="0.5"
        width={TILE - 1}
        height={TILE - 1}
        rx="14"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.14"
      />
      <path
        d={MARK}
        fill="#ffffff"
        fillRule="evenodd"
        clipRule="evenodd"
        transform={`translate(${TILE / 4} ${TILE / 4}) scale(${MARK_SCALE})`}
      />
    </svg>
  )
}
