/** App-wide settings: appearance, the local API, sharing on the network and the engine. */

import { t } from '@shared/i18n'
import type { EnvironmentState, Theme, UpdateState } from '@shared/types'
import { type ReactNode, useEffect, useState } from 'react'
import { tildePath } from '../lib/describe'
import {
  checkForUpdates,
  chooseModelsFolder,
  installUpdate,
  loadShare,
  newShareKey,
  openAbout,
  setApiPort,
  setCheckForUpdates,
  setGreetOnLoad,
  setSettingsOpen,
  setSharing,
  setTheme,
  showModelsFolder,
  useStudio,
} from '../state/store'
import { LanguagePicker } from './LanguagePicker'
import {
  Button,
  CopyButton,
  Dialog,
  ErrorNote,
  Segmented,
  SentenceWithLink,
  Spinner,
  Switch,
} from './ui'

/** Called during render, so the labels are in the app's current language. */
function themeOptions(): { value: Theme; label: string }[] {
  return [
    { value: 'system', label: t('settings.themeSystem') },
    { value: 'light', label: t('settings.themeLight') },
    { value: 'dark', label: t('settings.themeDark') },
  ]
}

const FIRST_PORT = 1024
const LAST_PORT = 65_535

export function SettingsDialog() {
  const open = useStudio((state) => state.settingsOpen)
  const settings = useStudio((state) => state.settings)
  const environment = useStudio((state) => state.environment)
  const app = useStudio((state) => state.app)
  const updates = useStudio((state) => state.updates)
  const library = useStudio((state) => state.library)
  const downloading = Object.values(library?.downloads ?? {}).some(
    (download) => download.phase === 'downloading' || download.phase === 'waiting',
  )

  if (!open) return null
  return (
    <Dialog title={t('settings.title')} onClose={closeSettings}>
      <Row label={t('settings.appearance')}>
        <div className="w-56">
          <Segmented
            label={t('settings.appearance')}
            value={settings.theme}
            options={themeOptions()}
            onChange={setTheme}
          />
        </div>
      </Row>

      <Row label={t('language.label')}>
        <LanguagePicker />
      </Row>

      <Row
        label={t('settings.apiPort')}
        hint={t('settings.apiPortHint', { url: `http://127.0.0.1:${settings.apiPort}/v1` })}
      >
        <PortField port={settings.apiPort} />
      </Row>

      <ShareRow enabled={settings.shareOnNetwork} />

      <Row
        label={t('settings.engine')}
        hint={<EngineSummary environment={environment} home={app?.homeDir ?? ''} />}
      >
        <EngineActions environment={environment} />
      </Row>

      {library && (
        <Row
          label={t('settings.modelsFolder')}
          hint={
            <SentenceWithLink
              sentence={(folder) => t('settings.modelsFolderHint', { folder })}
              link={tildePath(library.folder, app?.homeDir ?? '')}
              href={encodeURI(`file://${library.folder}`)}
              title={t('modelReview.showInFolder')}
              onClick={showModelsFolder}
            />
          }
        >
          <Button
            disabled={downloading}
            title={downloading ? t('download.changeFolderBusy') : undefined}
            onClick={chooseModelsFolder}
          >
            {t('download.changeFolder')}
          </Button>
        </Row>
      )}

      <Row label={t('settings.greeting')} hint={t('settings.greetingHint')}>
        <Switch
          label={t('settings.greeting')}
          checked={settings.greetOnLoad}
          onChange={setGreetOnLoad}
        />
      </Row>

      <Row label={t('settings.updates')} hint={<UpdateSummary updates={updates} />}>
        <UpdateAction updates={updates} />
      </Row>

      <Row label={t('settings.autoUpdate')} hint={t('settings.autoUpdateHint')}>
        <Switch
          label={t('settings.autoUpdate')}
          checked={settings.checkForUpdates}
          onChange={setCheckForUpdates}
        />
      </Row>

      <Row
        label={t('settings.about')}
        hint={t('settings.aboutHint', { version: app?.version ?? '' })}
      >
        <Button
          onClick={() => {
            closeSettings()
            openAbout('about')
          }}
        >
          {t('settings.aboutOpen')}
        </Button>
      </Row>
    </Dialog>
  )
}

function closeSettings(): void {
  setSettingsOpen(false)
}

function Row({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4 border-edge border-t px-5 py-4 first:border-t-0">
      <div className="min-w-0 flex-1">
        <p className="font-medium">{label}</p>
        {hint && <div className="mt-0.5 text-[12.5px] text-soft leading-snug">{hint}</div>}
      </div>
      <div className="flex min-h-8 shrink-0 items-center">{children}</div>
    </div>
  )
}

/**
 * Sharing the loaded model with other computers on this network: off unless
 * turned on, and then only for those given the access key.
 */
function ShareRow({ enabled }: { enabled: boolean }) {
  const share = useStudio((state) => state.share)
  useEffect(() => {
    void loadShare()
  }, [])
  const state = share?.state

  return (
    <div className="border-edge border-t px-5 py-4">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-medium">{t('settings.share')}</p>
          <p className="mt-0.5 text-[12.5px] text-soft leading-snug">{t('settings.shareHint')}</p>
        </div>
        <div className="flex min-h-8 shrink-0 items-center">
          <Switch
            label={t('settings.share')}
            checked={enabled}
            onChange={(on) => void setSharing(on)}
          />
        </div>
      </div>
      {share && state?.phase === 'on' && (
        <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2.5 rounded-xl bg-surface p-3.5 text-[12.5px]">
          <dt className="text-soft">{t('settings.shareAddress')}</dt>
          <dd className="min-w-0">
            {state.addresses.map((address, index) => (
              <div key={address} className="flex min-w-0 items-center gap-1">
                <span
                  dir="ltr"
                  className={`selectable truncate font-mono ${index > 0 ? 'text-soft' : ''}`}
                >
                  {address}
                </span>
                {index === 0 && <CopyButton text={address} />}
              </div>
            ))}
          </dd>
          <dt className="text-soft">{t('settings.shareKey')}</dt>
          <dd className="flex min-w-0 flex-wrap items-center gap-1">
            <span dir="ltr" className="selectable font-mono">
              {share.key}
            </span>
            <CopyButton text={share.key} />
            <Button variant="ghost" className="ms-auto" onClick={() => void newShareKey()}>
              {t('settings.shareNewKey')}
            </Button>
          </dd>
          <dd className="col-span-2 text-soft">{t('settings.shareKeyHint')}</dd>
        </dl>
      )}
      {state?.phase === 'failed' && <ErrorNote error={state.error} className="mt-3" />}
    </div>
  )
}

function PortField({ port }: { port: number }) {
  const [text, setText] = useState(String(port))
  useEffect(() => setText(String(port)), [port])

  const commit = () => {
    const value = Number(text)
    if (Number.isInteger(value) && value >= FIRST_PORT && value <= LAST_PORT) setApiPort(value)
    else setText(String(port))
  }
  return (
    <input
      aria-label={t('settings.apiPort')}
      inputMode="numeric"
      className="selectable h-8 w-20 rounded-lg border border-edge bg-raised px-2.5 text-end font-mono text-[13px] outline-none transition-colors focus:border-faint"
      value={text}
      onChange={(event) => setText(event.target.value.replace(/\D/g, ''))}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur()
      }}
    />
  )
}

function EngineSummary({ environment, home }: { environment: EnvironmentState; home: string }) {
  switch (environment.phase) {
    case 'ready':
      return (
        <>
          <p className="selectable">
            {environment.engineVersion} · Python {environment.pythonVersion}
          </p>
          <p className="selectable break-all">
            {environment.source === 'managed'
              ? t('settings.engineManaged')
              : t('settings.engineCustom', { path: tildePath(environment.pythonPath, home) })}
          </p>
        </>
      )
    case 'installing':
      return <p>{t('settings.engineInstalling')}</p>
    case 'failed':
      return <p className="selectable text-danger">{environment.error.message}</p>
    case 'missing':
      return <p>{t('settings.engineMissing')}</p>
  }
}

function EngineActions({ environment }: { environment: EnvironmentState }) {
  const { environment: api } = window.studio
  if (environment.phase === 'installing') return <Spinner />
  const usingOwn = environment.phase === 'ready' && environment.source === 'custom'
  return (
    <div className="flex flex-col items-stretch gap-2">
      {usingOwn ? (
        <Button onClick={() => void api.switchToBuiltIn()}>{t('settings.engineUseBuiltIn')}</Button>
      ) : (
        <Button onClick={() => void api.install()}>
          {environment.phase === 'ready'
            ? t('settings.engineReinstall')
            : t('settings.engineSetUp')}
        </Button>
      )}
      <Button variant="ghost" onClick={() => void api.choosePython()}>
        {usingOwn ? t('settings.engineChooseAnotherPython') : t('settings.engineUseOwnPython')}
      </Button>
    </div>
  )
}

function UpdateSummary({ updates }: { updates: UpdateState }) {
  switch (updates.phase) {
    case 'disabled':
      return <p>{t('settings.updatesDisabled')}</p>
    case 'idle':
      return (
        <p>{updates.checkedAt ? t('settings.updatesLatest') : t('settings.updatesNotChecked')}</p>
      )
    case 'checking':
      return <p>{t('settings.updatesChecking')}</p>
    case 'available':
      return <p>{t('settings.updatesAvailable', { version: updates.version })}</p>
    case 'downloading':
      return (
        <p className="tabular-nums">
          {t('settings.updatesDownloading', {
            version: updates.version,
            percent: updates.percent,
          })}
        </p>
      )
    case 'ready':
      return <p>{t('settings.updatesReady', { version: updates.version })}</p>
    case 'failed':
      return (
        <p className="selectable text-danger">
          {updates.error.message} {updates.error.hint}
        </p>
      )
  }
}

function UpdateAction({ updates }: { updates: UpdateState }) {
  switch (updates.phase) {
    case 'disabled':
      return null
    case 'checking':
    case 'downloading':
      return <Spinner />
    case 'available':
      return (
        <Button variant="primary" onClick={installUpdate}>
          {t('settings.updatesDownload')}
        </Button>
      )
    case 'ready':
      return (
        <Button variant="primary" onClick={installUpdate}>
          {t('settings.updatesRestart')}
        </Button>
      )
    case 'failed':
      return (
        <div className="flex flex-col items-stretch gap-2">
          <Button onClick={checkForUpdates}>{t('settings.updatesTryAgain')}</Button>
          <Button variant="ghost" onClick={installUpdate}>
            {t('settings.updatesDownloadFromGitHub')}
          </Button>
        </div>
      )
    case 'idle':
      return <Button onClick={checkForUpdates}>{t('settings.updatesCheckNow')}</Button>
  }
}
