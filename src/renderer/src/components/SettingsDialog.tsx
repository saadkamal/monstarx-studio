/**
 * App-wide settings: appearance, sharing on the network, updates, and in
 * Advanced, running in the background as a server, the local API and the engine.
 */

import { describeConnections } from '@shared/connections'
import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type { Companion, CompanionInfo } from '@shared/ipc'
import { yourModels } from '@shared/models'
import type {
  BackendChoice,
  EnvironmentState,
  LlamaBackend,
  Settings,
  StartupModel,
  Theme,
  UpdateState,
} from '@shared/types'
import { type ReactNode, useEffect, useState } from 'react'
import { tildePath } from '../lib/describe'
import {
  checkForUpdates,
  chooseModelsFolder,
  installUpdate,
  loadLoginItem,
  loadShare,
  newShareKey,
  openAbout,
  openLoginItems,
  setApiPort,
  setCheckForUpdates,
  setGreetOnLoad,
  setLlamaBackend,
  setMenuBar,
  setOpenAtLogin,
  setSettingsOpen,
  setSharing,
  setStartInMenuBar,
  setStartupModel,
  setTheme,
  showModelsFolder,
  useStudio,
} from '../state/store'
import { ClientList } from './Connections'
import { LanguagePicker } from './LanguagePicker'
import {
  Button,
  CopyButton,
  Dialog,
  ErrorNote,
  Segmented,
  Select,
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

      <ShareRow enabled={settings.shareOnNetwork} />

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

      <Row
        label={t('settings.updates')}
        hint={<UpdateSummary updates={updates} store={app?.store ?? null} />}
      >
        <UpdateAction updates={updates} />
      </Row>

      {!app?.store && (
        <Row label={t('settings.autoUpdate')} hint={t('settings.autoUpdateHint')}>
          <Switch
            label={t('settings.autoUpdate')}
            checked={settings.checkForUpdates}
            onChange={setCheckForUpdates}
          />
        </Row>
      )}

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

      <SectionTitle>{t('settings.advanced')}</SectionTitle>

      <BackgroundRows settings={settings} isMac={app?.platform === 'darwin'} />

      <StartupModelRow startupModel={settings.startupModel} />

      <Row
        label={t('settings.apiPort')}
        hint={t('settings.apiPortHint', { url: `http://127.0.0.1:${settings.apiPort}/v1` })}
      >
        <PortField port={settings.apiPort} />
      </Row>

      {app && !app.store && (
        <details className="border-edge border-t">
          <summary className="cursor-pointer px-5 py-4 font-medium">
            Opensky · MiniCPM Live + Whisper <span className="text-faint">β</span>
          </summary>
          <CompanionRow name="minicpm" />
          <CompanionRow name="whisper" />
        </details>
      )}

      <Row
        label={t('settings.engine')}
        hint={
          <EngineSummary
            environment={environment}
            home={app?.homeDir ?? ''}
            processorChosen={settings.llamaBackend === 'cpu'}
          />
        }
      >
        <EngineActions environment={environment} />
      </Row>

      {app?.engine === 'llama' && app.backends.length > 1 && (
        <Row
          label={t('settings.graphics')}
          hint={app.store ? t('settings.graphicsHintShipped') : t('settings.graphicsHint')}
        >
          <Select
            aria-label={t('settings.graphics')}
            className="w-44"
            value={settings.llamaBackend}
            disabled={environment.phase === 'installing'}
            onChange={(event) => setLlamaBackend(event.target.value as BackendChoice)}
          >
            <option value="auto">{t('settings.graphicsAuto')}</option>
            {app.backends.map((backend) => (
              <option key={backend} value={backend}>
                {backendLabel(backend)}
              </option>
            ))}
          </Select>
        </Row>
      )}
    </Dialog>
  )
}

function CompanionRow({ name }: { name: Companion }) {
  const api = window.studio.opensky
  const mini = name === 'minicpm'
  const port = mini ? 9060 : 8178
  const [info, setInfo] = useState<CompanionInfo | null>(null)
  const [saving, setSaving] = useState(false)
  const [pending, setPending] = useState(false)
  const state = info?.state
  const active = state === 'ready' || state === 'starting'
  useEffect(() => {
    let current = true
    const refresh = () =>
      void api.status(name).then((next) => {
        if (!current) return
        setInfo(next)
        if (next.state === 'ready' || next.state === 'starting') setSaving(next.saving)
      })
    refresh()
    const timer = setInterval(refresh, 2500)
    return () => {
      current = false
      clearInterval(timer)
    }
  }, [name, api])
  async function toggle() {
    if (pending) return
    if (state === 'missing') {
      await api.guide()
      return
    }
    setPending(true)
    try {
      setInfo(await (active ? api.stop(name) : api.start(name, saving)))
    } finally {
      setPending(false)
    }
  }
  const error =
    state === 'busy'
      ? t('engine.error.portTaken.message', { port })
      : state === 'failed'
        ? t('engine.error.crashed.message')
        : null
  return (
    <Row
      label={mini ? 'MiniCPM-o 4.5 · Q4_K_M' : `Whisper · ${info?.speech ?? 'base'}`}
      hint={
        <div className="flex flex-col gap-2">
          <span className="selectable">
            {state === 'missing'
              ? `${t('settings.engineMissing')} ${mini ? '6.8 GB' : info?.speech === 'small' ? '488 MB' : '148 MB'}`
              : `127.0.0.1:${port}`}
          </span>
          {mini && state !== 'missing' && (
            <div className="flex items-center gap-2">
              <Switch
                label={t('memorySaver.label')}
                checked={saving}
                disabled={pending || active}
                onChange={setSaving}
              />
              {t('memorySaver.label')} · {saving ? '4K · Q8' : '8K · F16'}
            </div>
          )}
          {error && <span role="alert">{error}</span>}
        </div>
      }
    >
      {info && (
        <Button disabled={pending} onClick={() => void toggle()}>
          {pending ? (
            <Spinner />
          ) : state === 'missing' ? (
            `${t('engineSetup.start')} ↗`
          ) : active ? (
            t('modelPanel.unload')
          ) : (
            t('modelReview.load')
          )}
        </Button>
      )}
    </Row>
  )
}

function closeSettings(): void {
  setSettingsOpen(false)
}

/** Starts a group of rows; the row after it needs no line of its own. */
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-edge border-t px-5 pt-6 pb-1 font-medium text-[12px] text-faint [&+*]:border-t-0">
      {children}
    </h2>
  )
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
          <dt className="text-soft">{t('settings.shareConnected')}</dt>
          <dd className="min-w-0">
            {state.clients.length === 0 ? (
              describeConnections(0)
            ) : (
              <ClientList clients={state.clients} className="-mx-3 -my-1.5" />
            )}
          </dd>
        </dl>
      )}
      {state?.phase === 'failed' && <ErrorNote error={state.error} className="mt-3" />}
    </div>
  )
}

/**
 * Running as a server in the background: the icon in the menu bar, opening
 * at login, and starting there without a window.
 */
function BackgroundRows({ settings, isMac }: { settings: Settings; isMac: boolean }) {
  const loginItem = useStudio((state) => state.loginItem)
  useEffect(() => {
    // The user may have changed it in System Settings since it was last read.
    void loadLoginItem()
  }, [])
  const opensAtLogin = loginItem !== null && (loginItem.enabled || loginItem.needsApproval)

  return (
    <>
      <Row
        label={isMac ? t('settings.menuBar') : t('settings.tray')}
        hint={isMac ? t('settings.menuBarHint') : t('settings.trayHint')}
      >
        <Switch
          label={isMac ? t('settings.menuBar') : t('settings.tray')}
          checked={settings.menuBar}
          onChange={setMenuBar}
        />
      </Row>

      {loginItem?.inSystemSettings && (
        <Row label={t('settings.openAtLogin')} hint={t('settings.openAtLoginInSystem')}>
          <Button onClick={openLoginItems}>{t('settings.openStartupApps')}</Button>
        </Row>
      )}

      {loginItem && !loginItem.inSystemSettings && (
        <Row
          label={t('settings.openAtLogin')}
          hint={
            !loginItem.available ? (
              t('settings.openAtLoginFromSource')
            ) : loginItem.needsApproval ? (
              <>
                <span className="text-warn">{t('settings.openAtLoginApproval')}</span>{' '}
                <button
                  type="button"
                  onClick={openLoginItems}
                  className="text-soft underline decoration-edge underline-offset-2 transition-colors hover:text-ink hover:decoration-current"
                >
                  {t('settings.openLoginItems')}
                </button>
              </>
            ) : (
              t('settings.openAtLoginHint')
            )
          }
        >
          <Switch
            label={t('settings.openAtLogin')}
            checked={opensAtLogin}
            disabled={!loginItem.available}
            onChange={(enabled) => void setOpenAtLogin(enabled)}
          />
        </Row>
      )}

      {/* Starting without a window needs the menu bar icon, the only way back to the app. */}
      {opensAtLogin && settings.menuBar && (
        <Row
          label={isMac ? t('settings.startInMenuBar') : t('settings.startInTray')}
          hint={isMac ? t('settings.startInMenuBarHint') : t('settings.startInTrayHint')}
        >
          <Switch
            label={isMac ? t('settings.startInMenuBar') : t('settings.startInTray')}
            checked={settings.startInMenuBar}
            onChange={setStartInMenuBar}
          />
        </Row>
      )}
    </>
  )
}

/** The select's value for no model. Every other value is a model, encoded by `startupKey`. */
const NO_STARTUP_MODEL = ''

function startupKey(model: StartupModel): string {
  return JSON.stringify([model.modelPath, model.adapterPath])
}

/** A model to load whenever the app starts: any model on this computer used before or downloaded. */
function StartupModelRow({ startupModel }: { startupModel: StartupModel | null }) {
  const recent = useStudio((state) => state.settings.recentModels)
  const library = useStudio((state) => state.library)
  const options = yourModels(recent, library?.models ?? [])
    .filter((model) => !model.remote)
    .map((model) => ({
      value: startupKey(model),
      model: { modelPath: model.modelPath, adapterPath: model.adapterPath },
      label: model.adapterName ? `${model.name} + ${model.adapterName}` : model.name,
    }))
  const current = startupModel ? startupKey(startupModel) : NO_STARTUP_MODEL
  // A model chosen before and gone from the list since is still shown, by its folder's name.
  if (startupModel && !options.some((option) => option.value === current)) {
    options.push({
      value: current,
      model: startupModel,
      label: startupModel.modelPath.split('/').filter(Boolean).at(-1) ?? startupModel.modelPath,
    })
  }

  return (
    <Row label={t('settings.startupModel')} hint={t('settings.startupModelHint')}>
      <Select
        aria-label={t('settings.startupModel')}
        className="w-52"
        value={current}
        onChange={(event) =>
          setStartupModel(
            options.find((option) => option.value === event.target.value)?.model ?? null,
          )
        }
      >
        <option value={NO_STARTUP_MODEL}>{t('settings.startupModelNone')}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </Row>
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

/** What each llama.cpp build is called: the graphics APIs by their names. */
function backendLabel(backend: LlamaBackend): string {
  switch (backend) {
    case 'cuda':
      return 'CUDA (NVIDIA)'
    case 'vulkan':
      return 'Vulkan'
    case 'metal':
      return 'Metal'
    case 'cpu':
      return t('settings.graphicsCpu')
  }
}

function EngineSummary({
  environment,
  home,
  processorChosen,
}: {
  environment: EnvironmentState
  home: string
  processorChosen: boolean
}) {
  switch (environment.phase) {
    case 'ready':
      if (environment.engine === 'llama') {
        return (
          <>
            <p className="selectable">
              {environment.engineVersion} · {backendLabel(environment.backend)}
            </p>
            <p className="selectable">
              {environment.devices.length > 0
                ? environment.devices
                    .map((device) =>
                      device.memoryBytes
                        ? `${device.name} (${formatBytes(device.memoryBytes)})`
                        : device.name,
                    )
                    .join(', ')
                : processorChosen
                  ? t('settings.engineProcessorChosen')
                  : t('settings.engineOnProcessor')}
            </p>
          </>
        )
      }
      return (
        <>
          <p className="selectable">
            {environment.engineVersion} · Python {environment.pythonVersion}
          </p>
          <p className="selectable break-all">
            {environment.source === 'managed'
              ? t('settings.engineManaged')
              : environment.source === 'bundled'
                ? t('settings.engineShipped')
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
  const runsLlama = useStudio((state) => state.app?.engine === 'llama')
  // A store build ships its engine, so there is nothing to install, only to check.
  const shipsEngine = useStudio((state) => state.app?.store != null)
  if (environment.phase === 'installing') return <Spinner />
  if (shipsEngine) {
    return <Button onClick={() => void api.install()}>{t('settings.engineCheckAgain')}</Button>
  }
  if (runsLlama) {
    return (
      <Button onClick={() => void api.install()}>
        {environment.phase === 'ready' ? t('settings.engineReinstall') : t('settings.engineSetUp')}
      </Button>
    )
  }
  const usingOwn =
    environment.phase === 'ready' && environment.engine === 'mlx' && environment.source === 'custom'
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

function UpdateSummary({
  updates,
  store,
}: {
  updates: UpdateState
  store: 'mac' | 'windows' | null
}) {
  switch (updates.phase) {
    case 'disabled':
      return (
        <p>
          {store === 'mac'
            ? t('settings.updatesAppStore')
            : store === 'windows'
              ? t('settings.updatesMicrosoftStore')
              : t('settings.updatesDisabled')}
        </p>
      )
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
