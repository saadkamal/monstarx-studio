/** App-wide settings: appearance, the local API port and the engine. */

import type { EnvironmentState, Theme, UpdateState } from '@shared/types'
import { type ReactNode, useEffect, useState } from 'react'
import { tildePath } from '../lib/describe'
import {
  checkForUpdates,
  installUpdate,
  openAbout,
  setApiPort,
  setCheckForUpdates,
  setSettingsOpen,
  setTheme,
  useStudio,
} from '../state/store'
import { Button, Dialog, Segmented, Spinner, Switch } from './ui'

const THEMES: { value: Theme; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

const FIRST_PORT = 1024
const LAST_PORT = 65_535

export function SettingsDialog() {
  const open = useStudio((state) => state.settingsOpen)
  const settings = useStudio((state) => state.settings)
  const environment = useStudio((state) => state.environment)
  const app = useStudio((state) => state.app)
  const updates = useStudio((state) => state.updates)

  if (!open) return null
  return (
    <Dialog title="Settings" onClose={closeSettings}>
      <Row label="Appearance">
        <div className="w-56">
          <Segmented
            label="Appearance"
            value={settings.theme}
            options={THEMES}
            onChange={setTheme}
          />
        </div>
      </Row>

      <Row
        label="Local API port"
        hint={`Other apps reach a loaded model at http://127.0.0.1:${settings.apiPort}/v1. A change applies the next time a model loads.`}
      >
        <PortField port={settings.apiPort} />
      </Row>

      <Row
        label="Engine"
        hint={<EngineSummary environment={environment} home={app?.homeDir ?? ''} />}
      >
        <EngineActions environment={environment} />
      </Row>

      <Row label="Updates" hint={<UpdateSummary updates={updates} />}>
        <UpdateAction updates={updates} />
      </Row>

      <Row
        label="Check for updates automatically"
        hint="Looks on GitHub for a new version when the app starts and every few hours."
      >
        <Switch
          label="Check for updates automatically"
          checked={settings.checkForUpdates}
          onChange={setCheckForUpdates}
        />
      </Row>

      <Row label="About" hint={`Version ${app?.version}. Free and open source.`}>
        <Button
          onClick={() => {
            closeSettings()
            openAbout('about')
          }}
        >
          About and disclaimer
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
      aria-label="Local API port"
      inputMode="numeric"
      className="selectable h-8 w-20 rounded-lg border border-edge bg-raised px-2.5 text-right font-mono text-[13px] outline-none transition-colors focus:border-faint"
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
              ? 'Installed and managed by the app.'
              : `Your environment: ${tildePath(environment.pythonPath, home)}`}
          </p>
        </>
      )
    case 'installing':
      return <p>Installing…</p>
    case 'failed':
      return <p className="selectable text-danger">{environment.error.message}</p>
    case 'missing':
      return <p>Not installed yet.</p>
  }
}

function EngineActions({ environment }: { environment: EnvironmentState }) {
  const { environment: api } = window.studio
  if (environment.phase === 'installing') return <Spinner />
  const usingOwn = environment.phase === 'ready' && environment.source === 'custom'
  return (
    <div className="flex flex-col items-stretch gap-2">
      {usingOwn ? (
        <Button onClick={() => void api.switchToBuiltIn()}>Use the built-in engine</Button>
      ) : (
        <Button onClick={() => void api.install()}>
          {environment.phase === 'ready' ? 'Reinstall' : 'Set up engine'}
        </Button>
      )}
      <Button variant="ghost" onClick={() => void api.choosePython()}>
        {usingOwn ? 'Choose another Python' : 'Use my own Python'}
      </Button>
    </div>
  )
}

function UpdateSummary({ updates }: { updates: UpdateState }) {
  switch (updates.phase) {
    case 'disabled':
      return <p>Off while the app runs from source.</p>
    case 'idle':
      return <p>{updates.checkedAt ? 'You have the latest version.' : 'Not checked yet.'}</p>
    case 'checking':
      return <p>Checking…</p>
    case 'available':
      return <p>Version {updates.version} is available to download.</p>
    case 'downloading':
      return (
        <p className="tabular-nums">
          Downloading version {updates.version}, {updates.percent}%
        </p>
      )
    case 'ready':
      return <p>Version {updates.version} is ready. It installs when the app restarts.</p>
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
          Download
        </Button>
      )
    case 'ready':
      return (
        <Button variant="primary" onClick={installUpdate}>
          Restart to update
        </Button>
      )
    case 'failed':
      return (
        <div className="flex flex-col items-stretch gap-2">
          <Button onClick={checkForUpdates}>Try again</Button>
          <Button variant="ghost" onClick={installUpdate}>
            Download from GitHub
          </Button>
        </div>
      )
    case 'idle':
      return <Button onClick={checkForUpdates}>Check now</Button>
  }
}
