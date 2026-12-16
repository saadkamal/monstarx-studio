/** Settings, kept in one JSON file in the app's data folder. */

import { isAbsolute } from 'node:path'
import { isLocaleCode } from '@shared/i18n/locales'
import type {
  BackendChoice,
  GenerationParams,
  ReasoningChoice,
  RecentModel,
  RemoteSource,
  ServerKind,
  Settings,
  StartupModel,
  Theme,
} from '@shared/types'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  apiPort: 8080,
  customPython: null,
  modelsFolder: null,
  recentModels: [],
  modelParams: {},
  sidebarOpen: true,
  checkForUpdates: true,
  greetOnLoad: true,
  language: 'system',
  acceptedDisclaimer: null,
  shareOnNetwork: false,
  menuBar: false,
  startInMenuBar: false,
  startupModel: null,
  llamaBackend: 'auto',
}

const THEMES: readonly Theme[] = ['system', 'light', 'dark']
const MAX_RECENT_MODELS = 8
const FIRST_UNPRIVILEGED_PORT = 1024
const LAST_PORT = 65_535

export class SettingsStore {
  private settings: Settings = DEFAULT_SETTINGS
  private writes: Promise<void> = Promise.resolve()

  constructor(
    private readonly file: string,
    private readonly onChange: (settings: Settings) => void,
  ) {}

  async load(): Promise<void> {
    this.settings = normalizeSettings(await readJsonFile(this.file))
  }

  get(): Settings {
    return this.settings
  }

  update(patch: Partial<Settings>): Settings {
    this.settings = normalizeSettings({ ...this.settings, ...patch })
    const snapshot = this.settings
    // Writes are queued so that two quick changes cannot land out of order.
    this.writes = this.writes
      .then(() => writeJsonFile(this.file, snapshot))
      .catch((error) => console.error('Settings could not be saved:', error))
    this.onChange(snapshot)
    return snapshot
  }

  /** Puts a model at the top of the recent list. */
  rememberModel(recent: RecentModel): void {
    const others = this.settings.recentModels.filter(
      (other) => other.modelPath !== recent.modelPath || other.adapterPath !== recent.adapterPath,
    )
    this.update({ recentModels: [recent, ...others] })
  }

  /**
   * Takes a model, with the adapter it was used with, off the recent list and
   * returns it. It no longer loads at start-up either, which would list it again.
   */
  forgetModel(modelPath: string, adapterPath: string | null): RecentModel | null {
    const { recentModels, startupModel } = this.settings
    const isForgotten = (model: { modelPath: string; adapterPath: string | null }) =>
      model.modelPath === modelPath && model.adapterPath === adapterPath
    const forgotten = recentModels.find(isForgotten)
    if (!forgotten) return null
    this.update({
      recentModels: recentModels.filter((recent) => recent !== forgotten),
      ...(startupModel && isForgotten(startupModel) ? { startupModel: null } : {}),
    })
    return forgotten
  }

  /** Resolves once every pending change is on disk. */
  flush(): Promise<void> {
    return this.writes
  }
}

/**
 * Builds valid settings from whatever is on disk. Unknown or damaged values
 * fall back to their defaults, so an old or hand-edited file never breaks the app.
 */
export function normalizeSettings(raw: unknown): Settings {
  const record = asRecord(raw)
  const port = asNumber(record.apiPort)
  return {
    theme: THEMES.find((theme) => theme === record.theme) ?? DEFAULT_SETTINGS.theme,
    apiPort:
      port !== null &&
      Number.isInteger(port) &&
      port >= FIRST_UNPRIVILEGED_PORT &&
      port <= LAST_PORT
        ? port
        : DEFAULT_SETTINGS.apiPort,
    customPython:
      typeof record.customPython === 'string' && record.customPython !== ''
        ? record.customPython
        : null,
    modelsFolder:
      typeof record.modelsFolder === 'string' && isAbsolute(record.modelsFolder)
        ? record.modelsFolder
        : null,
    recentModels: (Array.isArray(record.recentModels) ? record.recentModels : [])
      .map(normalizeRecentModel)
      .filter((recent): recent is RecentModel => recent !== null)
      .slice(0, MAX_RECENT_MODELS),
    modelParams: Object.fromEntries(
      Object.entries(asRecord(record.modelParams))
        .map(([path, params]) => [path, normalizeParams(params)] as const)
        .filter((entry): entry is [string, GenerationParams] => entry[1] !== null),
    ),
    sidebarOpen:
      typeof record.sidebarOpen === 'boolean' ? record.sidebarOpen : DEFAULT_SETTINGS.sidebarOpen,
    checkForUpdates:
      typeof record.checkForUpdates === 'boolean'
        ? record.checkForUpdates
        : DEFAULT_SETTINGS.checkForUpdates,
    greetOnLoad:
      typeof record.greetOnLoad === 'boolean' ? record.greetOnLoad : DEFAULT_SETTINGS.greetOnLoad,
    language: isLocaleCode(record.language) ? record.language : DEFAULT_SETTINGS.language,
    acceptedDisclaimer:
      typeof record.acceptedDisclaimer === 'string' ? record.acceptedDisclaimer : null,
    shareOnNetwork: record.shareOnNetwork === true,
    menuBar: record.menuBar === true,
    // Without the menu bar, an app started without a window could not be reached.
    startInMenuBar: record.menuBar === true && record.startInMenuBar === true,
    startupModel: normalizeStartupModel(record.startupModel),
    llamaBackend:
      BACKEND_CHOICES.find((choice) => choice === record.llamaBackend) ??
      DEFAULT_SETTINGS.llamaBackend,
  }
}

const BACKEND_CHOICES: readonly BackendChoice[] = ['auto', 'cuda', 'vulkan', 'cpu', 'metal']

function normalizeStartupModel(raw: unknown): StartupModel | null {
  const record = asRecord(raw)
  const isFolder = (value: unknown): value is string =>
    typeof value === 'string' && isAbsolute(value)
  if (!isFolder(record.modelPath)) return null
  return {
    modelPath: record.modelPath,
    adapterPath: isFolder(record.adapterPath) ? record.adapterPath : null,
  }
}

function normalizeRecentModel(raw: unknown): RecentModel | null {
  const record = asRecord(raw)
  if (typeof record.modelPath !== 'string' || typeof record.modelName !== 'string') return null
  const hasAdapter =
    typeof record.adapterPath === 'string' && typeof record.adapterName === 'string'
  const remote = normalizeRemote(record.remote)
  return {
    modelPath: record.modelPath,
    modelName: record.modelName,
    adapterPath: hasAdapter && !remote ? (record.adapterPath as string) : null,
    adapterName: hasAdapter && !remote ? (record.adapterName as string) : null,
    sizeBytes: asNumber(record.sizeBytes) ?? 0,
    lastUsedAt: asNumber(record.lastUsedAt) ?? 0,
    ...(remote ? { remote } : {}),
  }
}

const SERVER_KINDS: readonly ServerKind[] = ['monstarx', 'lmstudio', 'ollama', 'other']

function normalizeRemote(raw: unknown): RemoteSource | null {
  if (raw === undefined) return null
  const record = asRecord(raw)
  const kind = SERVER_KINDS.find((known) => known === record.kind)
  if (
    typeof record.baseUrl !== 'string' ||
    !/^https?:\/\//.test(record.baseUrl) ||
    typeof record.modelId !== 'string' ||
    typeof record.host !== 'string' ||
    !kind
  ) {
    return null
  }
  return { baseUrl: record.baseUrl, modelId: record.modelId, kind, host: record.host }
}

/** Saved settings are complete or dropped; ranges are checked against the model on use. */
function normalizeParams(raw: unknown): GenerationParams | null {
  const record = asRecord(raw)
  const reasoning = asRecord(record.reasoning)
  const contextLength = asNumber(record.contextLength)
  const replyLength = asNumber(record.replyLength)
  const temperature = asNumber(record.temperature)
  const topP = asNumber(record.topP)
  if (
    contextLength === null ||
    replyLength === null ||
    temperature === null ||
    topP === null ||
    typeof reasoning.enabled !== 'boolean'
  ) {
    return null
  }
  const choice: ReasoningChoice = {
    enabled: reasoning.enabled,
    effort: typeof reasoning.effort === 'string' ? reasoning.effort : null,
  }
  // Settings saved before thinking limits existed have none, which means no limit.
  const thinkingLimit = asNumber(record.thinkingLimit)
  return {
    ...(record.memorySaverGB === 5 || record.memorySaverGB === 10
      ? { memorySaverGB: record.memorySaverGB }
      : {}),
    reasoning: choice,
    contextLength,
    replyLength,
    thinkingLimit: thinkingLimit !== null && thinkingLimit > 0 ? thinkingLimit : null,
    temperature,
    topP,
    systemPrompt: typeof record.systemPrompt === 'string' ? record.systemPrompt : '',
  }
}
