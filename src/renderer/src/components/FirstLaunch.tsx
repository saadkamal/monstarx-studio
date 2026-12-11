/**
 * The step every new user sees once, before anything else: what the app is
 * for, who is responsible for what it runs, and a button to accept that.
 * A copy from an app store welcomes people with what the app does for them,
 * and keeps its terms one click away.
 *
 * It cannot be dismissed. Accepting records the version of the disclaimer, so
 * a later change to the terms brings this step back.
 */

import { getLocale, t } from '@shared/i18n'
import { Coins, Info, Lock, Plane } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { disclaimerBody } from '../lib/disclaimer'
import { acceptDisclaimer, useStudio } from '../state/store'
import { Logo } from './AboutDialog'
import { LanguagePicker } from './LanguagePicker'
import { Markdown } from './Markdown'
import { Button, Dialog } from './ui'

export function FirstLaunch() {
  const app = useStudio((state) => state.app)
  const [showingFullText, setShowingFullText] = useState(false)
  // Which card to show depends on where this copy came from.
  if (!app) return null
  const store = app.store
  return (
    <Dialog
      title={store ? t('welcomeStore.title') : t('welcome.title')}
      header={<LanguagePicker />}
      footer={
        <>
          <Button variant="ghost" onClick={() => void window.studio.app.quit()}>
            {t('welcome.quit')}
          </Button>
          <div className="flex-1" />
          <Button variant="primary" size="lg" onClick={acceptDisclaimer}>
            {store ? t('welcomeStore.start') : t('welcome.accept')}
          </Button>
        </>
      }
    >
      {showingFullText ? (
        <FullText store={store} onBack={() => setShowingFullText(false)} />
      ) : store ? (
        <StoreWelcome onReadMore={() => setShowingFullText(true)} />
      ) : (
        <Summary onReadMore={() => setShowingFullText(true)} />
      )}
    </Dialog>
  )
}

function Summary({ onReadMore }: { onReadMore: () => void }) {
  const points = [
    t('welcome.pointResearch'),
    t('welcome.pointResponsibility'),
    t('welcome.pointAbliterated'),
    t('welcome.pointLiability'),
  ]
  return (
    <div className="selectable px-6 pt-6 pb-5">
      <div className="flex items-center gap-4">
        <Logo size={48} />
        <p className="text-[15px] leading-relaxed">{t('welcome.intro')}</p>
      </div>
      <ul className="mt-5 flex flex-col gap-3">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-[14px] leading-relaxed">
            <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-ink" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <Acceptance onReadMore={onReadMore} />
    </div>
  )
}

/** What the app does for people, for a copy from an app store. */
function StoreWelcome({ onReadMore }: { onReadMore: () => void }) {
  const points: { icon: ReactNode; text: string }[] = [
    { icon: <Plane size={16} />, text: t('welcomeStore.pointOffline') },
    { icon: <Coins size={16} />, text: t('welcomeStore.pointFree') },
    { icon: <Lock size={16} />, text: t('welcomeStore.pointPrivate') },
    { icon: <Info size={16} />, text: t('welcomeStore.pointCareful') },
  ]
  return (
    <div className="selectable px-6 pt-6 pb-5">
      <div className="flex items-center gap-4">
        <Logo size={48} />
        <p className="font-medium text-[16px] leading-snug">{t('welcomeStore.intro')}</p>
      </div>
      <ul className="mt-5 flex flex-col gap-3.5">
        {points.map((point) => (
          <li key={point.text} className="flex gap-3 text-[14px] leading-relaxed">
            <span className="mt-[0.2em] shrink-0 text-soft">{point.icon}</span>
            <span>{point.text}</span>
          </li>
        ))}
      </ul>
      <Acceptance onReadMore={onReadMore} />
    </div>
  )
}

function Acceptance({ onReadMore }: { onReadMore: () => void }) {
  return (
    <p className="mt-5 text-soft leading-relaxed">
      {t('welcome.acceptance')}{' '}
      <TextButton onClick={onReadMore}>{t('welcome.readDisclaimer')}</TextButton>
    </p>
  )
}

function FullText({ store, onBack }: { store: 'mac' | 'windows' | null; onBack: () => void }) {
  return (
    <div className="px-6 py-5">
      <p className="mb-4 text-soft">
        <TextButton onClick={onBack}>{t('welcome.backToSummary')}</TextButton>
        {getLocale() !== 'en' && <span className="ms-3">{t('welcome.englishOnly')}</span>}
      </p>
      {/* The legal text is in English whatever the app's language. */}
      <div lang="en" dir="ltr" className="[&_.markdown]:text-[13.5px] [&_.markdown]:leading-[1.6]">
        <Markdown text={disclaimerBody(store)} />
      </div>
    </div>
  )
}

function TextButton({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-ink underline decoration-faint underline-offset-4 transition-colors hover:decoration-ink"
    >
      {children}
    </button>
  )
}
