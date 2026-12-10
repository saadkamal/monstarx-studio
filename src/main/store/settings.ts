/** Settings, kept in one JSON file in the app's data folder. */

import { isLocaleCode } from '@shared/i18n/locales'
import type { GenerationParams, ReasoningChoice, RecentModel, Settings, Theme } from '@shared/types'
import { asNumber, asRecord, readJsonFile, writeJsonFile } from '../files'

export const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
  apiPort: 8080,
  customPython: null,
  recentModels: [],
  modelParams: {},
  sidebarOpen: true,
  checkForUpdates: true,
  language: 'system',
  acceptedDisclaimer: null,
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
    language: isLocaleCode(record.language) ? record.language : DEFAULT_SETTINGS.language,
    acceptedDisclaimer:
      typeof record.acceptedDisclaimer === 'string' ? record.acceptedDisclaimer : null,
  }
}

function normalizeRecentModel(raw: unknown): RecentModel | null {
  const record = asRecord(raw)
  if (typeof record.modelPath !== 'string' || typeof record.modelName !== 'string') return null
  const hasAdapter =
    typeof record.adapterPath === 'string' && typeof record.adapterName === 'string'
  return {
    modelPath: record.modelPath,
    modelName: record.modelName,
    adapterPath: hasAdapter ? (record.adapterPath as string) : null,
    adapterName: hasAdapter ? (record.adapterName as string) : null,
    sizeBytes: asNumber(record.sizeBytes) ?? 0,
    lastUsedAt: asNumber(record.lastUsedAt) ?? 0,
  }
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
    reasoning: choice,
    contextLength,
    replyLength,
    thinkingLimit: thinkingLimit !== null && thinkingLimit > 0 ? thinkingLimit : null,
    temperature,
    topP,
    systemPrompt: typeof record.systemPrompt === 'string' ? record.systemPrompt : '',
  }
}
