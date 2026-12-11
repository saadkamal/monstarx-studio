/**
 * What the menu of the app's icon in the menu bar holds, built from the app's
 * state: the loaded model and the memory it takes, who is connected, and what
 * a server needs at hand. Plain data, so it is tested without Electron;
 * `tray.ts` turns it into a native menu.
 */

import { clientLabel, describeConnections } from '@shared/connections'
import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import { describeTarget, type YourModel } from '@shared/models'
import type { EngineState, LoadTarget, ShareClient, ShareState } from '@shared/types'

/** How many models Load Model lists. All Models… opens the rest. */
const MAX_MODELS = 10

export interface TrayStatus {
  appName: string
  engine: EngineState
  /** What the engine takes now; null when no model runs here. */
  memoryBytes: number | null
  /** Sharing as Settings has it. */
  sharing: boolean
  /** Sharing as it is, with the computers connected. */
  share: ShareState
  /** The models on this computer, the most recently used first. */
  models: YourModel[]
}

export type TrayAction =
  | { type: 'open' }
  | { type: 'settings' }
  | { type: 'models' }
  | { type: 'load'; modelPath: string; adapterPath: string | null }
  | { type: 'unload' }
  | { type: 'share'; enabled: boolean }
  | { type: 'quit' }

export type TrayItem =
  | { type: 'separator' }
  /** A line that only reports something, shown greyed out. */
  | { type: 'status'; label: string }
  /** `checked` makes it a check box. */
  | { type: 'command'; label: string; action: TrayAction; checked?: boolean }
  | { type: 'submenu'; label: string; items: TrayItem[] }

const SEPARATOR: TrayItem = { type: 'separator' }

export function trayItems(status: TrayStatus): TrayItem[] {
  const { appName, share } = status
  return [
    ...modelLines(status),
    ...(share.phase === 'on' ? [connectionsLine(share.clients)] : []),
    SEPARATOR,
    ...modelCommands(status),
    SEPARATOR,
    {
      type: 'command',
      label: t('tray.share'),
      action: { type: 'share', enabled: !status.sharing },
      checked: status.sharing,
    },
    ...(share.phase === 'failed' ? [{ type: 'status', label: share.error.message } as const] : []),
    SEPARATOR,
    { type: 'command', label: t('tray.open', { app: appName }), action: { type: 'open' } },
    { type: 'command', label: t('menu.app.settings'), action: { type: 'settings' } },
    SEPARATOR,
    { type: 'command', label: t('menu.app.quit', { app: appName }), action: { type: 'quit' } },
  ]
}

/** The icon's tooltip: the app and what it is doing. */
export function trayToolTip(status: TrayStatus): string {
  const [first] = modelLines(status)
  return first?.type === 'status' ? `${status.appName}\n${first.label}` : status.appName
}

/** The icon is drawn solid while a model is ready, and faint otherwise. */
export function trayIconState(status: TrayStatus): 'ready' | 'idle' {
  return status.engine.phase === 'ready' ? 'ready' : 'idle'
}

function modelLines({ engine, memoryBytes }: TrayStatus): TrayItem[] {
  switch (engine.phase) {
    case 'idle':
      return [{ type: 'status', label: t('topBar.noModel') }]
    case 'loading':
      return [
        {
          type: 'status',
          label: t('topBar.modelLoading', { model: describeTarget(engine.target) }),
        },
      ]
    case 'failed':
      return [
        { type: 'status', label: t('topBar.modelFailed', { model: engine.target.model.name }) },
      ]
    case 'ready': {
      const name: TrayItem = { type: 'status', label: describeTarget(engine.target) }
      const { remote } = engine.target.model
      if (remote)
        return [name, { type: 'status', label: t('chooser.onComputer', { host: remote.host }) }]
      if (memoryBytes === null) return [name]
      return [
        name,
        { type: 'status', label: t('common.memoryInUse', { size: formatBytes(memoryBytes) }) },
      ]
    }
  }
}

/** How many computers are connected, opening onto a list of them. */
function connectionsLine(clients: ShareClient[]): TrayItem {
  if (clients.length === 0) return { type: 'status', label: describeConnections(0) }
  return {
    type: 'submenu',
    label: describeConnections(clients.length),
    items: clients.map((client) => {
      const computer = clientLabel(client)
      return {
        type: 'status',
        label: client.replying > 0 ? t('connections.computerReplying', { computer }) : computer,
      }
    }),
  }
}

function modelCommands({ engine, models }: TrayStatus): TrayItem[] {
  const commands: TrayItem[] = []
  if (engine.phase === 'loading') {
    commands.push({ type: 'command', label: t('tray.stopLoading'), action: { type: 'unload' } })
  } else if (engine.phase === 'ready') {
    commands.push({
      type: 'command',
      label: engine.target.model.remote ? t('modelPanel.disconnect') : t('tray.unload'),
      action: { type: 'unload' },
    })
  }
  const current = engine.phase === 'ready' || engine.phase === 'loading' ? engine.target : null
  const listed: TrayItem[] = models.slice(0, MAX_MODELS).map((model) => ({
    type: 'command',
    label: model.adapterName ? `${model.name} + ${model.adapterName}` : model.name,
    action: { type: 'load', modelPath: model.modelPath, adapterPath: model.adapterPath },
    checked: isTarget(current, model),
  }))
  commands.push({
    type: 'submenu',
    label: t('tray.load'),
    items: [
      ...(listed.length > 0 ? listed : [{ type: 'status', label: t('tray.noModels') } as const]),
      SEPARATOR,
      { type: 'command', label: t('tray.allModels'), action: { type: 'models' } },
    ],
  })
  return commands
}

function isTarget(target: LoadTarget | null, model: YourModel): boolean {
  return (
    target !== null &&
    !target.model.remote &&
    target.model.path === model.modelPath &&
    (target.adapter?.path ?? null) === model.adapterPath
  )
}
