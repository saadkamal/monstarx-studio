/** About the app and its makers, and the disclaimer that comes with it. */

import { ABOUT } from '@shared/about'
import type { ReactNode } from 'react'
// The repository's DISCLAIMER.md is the one source of this text.
import disclaimer from '../../../../DISCLAIMER.md?raw'
import { type AboutPage, openAbout, useStudio } from '../state/store'
import { Markdown } from './Markdown'
import { Button, Dialog, Segmented } from './ui'

const PAGES: { value: AboutPage; label: string }[] = [
  { value: 'about', label: 'About' },
  { value: 'disclaimer', label: 'Disclaimer' },
]

/** The page already says "Disclaimer", so the document's own title is left out. */
const DISCLAIMER_BODY = disclaimer
  .replace(/^# .*\n+/, '')
  // In the repository the link is relative; in the app it has to point at GitHub.
  .replace('](LICENSE)', `](${ABOUT.projectUrl}/blob/main/LICENSE)`)

export function AboutDialog() {
  const page = useStudio((state) => state.aboutPage)
  if (!page) return null
  return (
    <Dialog
      title="About MonstarX Studio"
      onClose={closeAbout}
      header={
        <div className="w-52">
          <Segmented label="Page" value={page} options={PAGES} onChange={openAbout} />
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
  return (
    <div className="px-6 pt-6 pb-5">
      <div className="flex items-center gap-4">
        <Logo size={56} />
        <div>
          <h2 className="font-semibold text-[19px] tracking-[-0.01em]">MonstarX Studio</h2>
          <p className="text-soft tabular-nums">Version {version}</p>
        </div>
      </div>

      <p className="selectable mt-5 text-[14px] leading-relaxed">
        Run a local model from a folder on your computer, with an optional adapter, behind a clean
        chat window and a local API.
      </p>
      <p className="selectable mt-3 text-[14px] text-soft leading-relaxed">
        MonstarX Studio is an open-source project. Anyone can use it, read its code, change it and
        share it under the {ABOUT.license} license.
      </p>

      <dl className="mt-5 overflow-hidden rounded-xl border border-edge">
        <Credit label="Author" value={ABOUT.author.name}>
          {ABOUT.author.links.map((link) => (
            <ExternalLink key={link.label} href={link.url}>
              {link.label}
            </ExternalLink>
          ))}
        </Credit>
        <Credit label="Company" value={ABOUT.company.name}>
          <ExternalLink href={ABOUT.company.url}>{ABOUT.company.site}</ExternalLink>
        </Credit>
        <Credit label="Source" value="Open source">
          <ExternalLink href={ABOUT.projectUrl}>View on GitHub</ExternalLink>
        </Credit>
      </dl>

      <div className="mt-5 flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
        <p className="min-w-0 flex-1 text-[13px] text-soft leading-snug">
          Made for experiment and research only. You are responsible for the models you run and for
          what you do with them.
        </p>
        <Button onClick={() => openAbout('disclaimer')}>Read the disclaimer</Button>
      </div>
    </div>
  )
}

function Disclaimer() {
  return (
    <div className="px-6 py-5 [&_.markdown]:text-[13.5px] [&_.markdown]:leading-[1.6]">
      <Markdown text={DISCLAIMER_BODY} />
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
  return (
    <p className="mx-auto mt-10 max-w-sm text-center text-[12px] text-faint leading-relaxed">
      For experiment and research only. You are responsible for the models you run.{' '}
      <button
        type="button"
        className="underline decoration-edge underline-offset-2 transition-colors hover:text-soft"
        onClick={() => openAbout('disclaimer')}
      >
        Disclaimer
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
