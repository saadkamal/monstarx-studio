/**
 * Domain types shared by the app core (main process), the preload bridge and
 * the interface (renderer). Everything here is plain data that survives IPC.
 */

import type { LanguageSetting } from './i18n/locales'

/** A failure in plain words: what happened, what to do next, and details for a bug report. */
export interface AppError {
  message: string
  hint?: string
  details?: string
}

/** Something about a model or adapter the user should know before loading it. */
export interface Issue {
  /** An `error` blocks loading; a `warning` does not. */
  level: 'error' | 'warning'
  message: string
  hint?: string
}

// --- Models -----------------------------------------------------------------

export type ModelFormat = 'mlx' | 'gguf' | 'unknown'

/**
 * The two tensor layouts an MLX conversion can use. mlx-lm writes
 * `model.layers…`; mlx-vlm writes `language_model.model.layers…`.
 */
export type MlxLayout = 'mlx-lm' | 'mlx-vlm'

export interface Quantization {
  /** Bits per weight for most of the model. */
  bits: number
  /** Other bit widths used by individual layers in a mixed-precision build. */
  otherBits: number[]
}

export interface ReasoningSupport {
  /** The chat template can turn thinking off. */
  canDisable: boolean
  /** Effort levels the template accepts, weakest first. Empty when there is only on and off. */
  efforts: string[]
}

export interface ModelCapabilities {
  reasoning: ReasoningSupport | null
  tools: boolean
  vision: boolean
}

export type MemoryFit = 'fits' | 'tight' | 'too-large'

export interface ModelInfo {
  path: string
  name: string
  format: ModelFormat
  layout: MlxLayout | null
  /** `model_type` from config.json, for example `qwen4_moe`. */
  architecture: string | null
  quantization: Quantization | null
  /** Size of the weight files on disk. */
  sizeBytes: number
  /** The longest context the model was built for. */
  contextWindow: number | null
  capabilities: ModelCapabilities
  /** Sampling defaults the model ships with in generation_config.json. */
  sampling: { temperature: number | null; topP: number | null }
  /** Whether the weights fit in this computer's GPU memory. Null when unknown. */
  memory: { fit: MemoryFit; limitBytes: number } | null
  issues: Issue[]
}

export interface AdapterInfo {
  path: string
  name: string
  /** `fine_tune_type` from adapter_config.json: `lora`, `dora` or `full`. */
  kind: string | null
  rank: number | null
  /** Number of weight matrices the adapter changes. */
  targetCount: number
  sizeBytes: number
  issues: Issue[]
}

// --- Generation -------------------------------------------------------------

export interface ReasoningChoice {
  enabled: boolean
  /** One of the model's effort levels, or null when the model has none. */
  effort: string | null
}

export interface GenerationParams {
  reasoning: ReasoningChoice
  /** Most tokens the prompt and the reply may use together. */
  contextLength: number
  /** Most tokens a single reply may use, thinking included. */
  replyLength: number
  /**
   * Most of the reply's tokens the model may spend thinking before it must
   * answer, or null for no limit. Always less than `replyLength`.
   */
  thinkingLimit: number | null
  temperature: number
  topP: number
  systemPrompt: string
}

// --- Engine -----------------------------------------------------------------

export type InstallStep = 'tools' | 'python' | 'engine' | 'verify'

/** The Python environment that engines run in. */
export type EnvironmentState =
  | { phase: 'missing' }
  | { phase: 'installing'; step: InstallStep; detail: string | null }
  | {
      phase: 'ready'
      source: 'managed' | 'custom'
      pythonPath: string
      pythonVersion: string
      /** For example `mlx-lm 0.32.3`. */
      engineVersion: string
    }
  | { phase: 'failed'; error: AppError }

export interface LoadTarget {
  model: ModelInfo
  adapter: AdapterInfo | null
}

export interface LocalApi {
  /** For example `http://127.0.0.1:8080/v1`. */
  baseUrl: string
  modelId: string
  port: number
  /** The port from Settings was taken, so another one is in use. */
  usingFallbackPort: boolean
}

export type EngineState =
  | { phase: 'idle' }
  | { phase: 'loading'; target: LoadTarget; startedAt: number }
  | {
      phase: 'ready'
      target: LoadTarget
      api: LocalApi
      loadSeconds: number
      /** Memory the engine holds after loading, as it reports it. */
      memoryBytes: number | null
      /** Memory each token of context adds, as the engine measured it for this model. */
      contextBytesPerToken: number | null
    }
  | { phase: 'failed'; target: LoadTarget; error: AppError }

export interface LoadRequest {
  modelPath: string
  adapterPath: string | null
  params: GenerationParams
}

// --- Chats ------------------------------------------------------------------

export interface ReplyStats {
  /** Size of the prompt, or null for a reply that was stopped before the engine reported it. */
  promptTokens: number | null
  /** Prompt tokens reused from the previous turn, which cost no time. */
  cachedTokens: number
  replyTokens: number
  secondsToFirstToken: number
  tokensPerSecond: number | null
}

export type FinishReason = 'stop' | 'length'

export interface UserMessage {
  id: string
  role: 'user'
  content: string
  createdAt: number
}

export interface AssistantMessage {
  id: string
  role: 'assistant'
  content: string
  reasoning: string
  /** How long the model thought before it started to answer. */
  reasoningSeconds: number | null
  status: 'streaming' | 'complete' | 'stopped' | 'failed'
  finishReason: FinishReason | null
  stats: ReplyStats | null
  error: AppError | null
  createdAt: number
}

export type ChatMessage = UserMessage | AssistantMessage

export interface Chat {
  id: string
  title: string
  createdAt: number
  updatedAt: number
  messages: ChatMessage[]
}

export type ChatSummary = Pick<Chat, 'id' | 'title' | 'updatedAt'>

export interface ChatRequest {
  messages: { role: 'user' | 'assistant'; content: string }[]
  params: GenerationParams
  /** Keep writing the final assistant message instead of starting a new reply. */
  continueLast?: boolean
}

export type ChatStreamEvent = { streamId: string } & (
  | { type: 'reading'; processed: number; total: number }
  | { type: 'delta'; content: string; reasoning: string }
  | { type: 'done'; finishReason: FinishReason | null; stats: ReplyStats | null }
  | { type: 'error'; error: AppError }
)

// --- Updates ----------------------------------------------------------------

export type UpdateState =
  /** The app runs from source, where there is nothing to update. */
  | { phase: 'disabled' }
  /** Nothing newer was found at `checkedAt`, or no check has run yet. */
  | { phase: 'idle'; checkedAt: number | null }
  | { phase: 'checking' }
  /** A newer version exists, and this build cannot install it by itself. */
  | { phase: 'available'; version: string }
  | { phase: 'downloading'; version: string; percent: number }
  /** Downloaded; it installs when the app restarts. */
  | { phase: 'ready'; version: string }
  | { phase: 'failed'; error: AppError }

// --- Settings ---------------------------------------------------------------

export type Theme = 'system' | 'light' | 'dark'

export interface RecentModel {
  modelPath: string
  modelName: string
  adapterPath: string | null
  adapterName: string | null
  sizeBytes: number
  lastUsedAt: number
}

export interface Settings {
  theme: Theme
  /** Preferred port for the local API. */
  apiPort: number
  /** A Python interpreter to use instead of the environment the app manages. */
  customPython: string | null
  recentModels: RecentModel[]
  /** Generation settings remembered per model folder. */
  modelParams: Record<string, GenerationParams>
  sidebarOpen: boolean
  /** Look for a new version at start-up and every few hours. */
  checkForUpdates: boolean
  /** The app's language, or `system` to follow the device. */
  language: LanguageSetting
  /** The version of the disclaimer the user accepted, or null before they have. */
  acceptedDisclaimer: string | null
}

/** The settings the interface may change directly. The rest change through app-core actions. */
export type EditableSettings = Pick<
  Settings,
  | 'theme'
  | 'apiPort'
  | 'modelParams'
  | 'sidebarOpen'
  | 'checkForUpdates'
  | 'language'
  | 'acceptedDisclaimer'
>

export interface AppInfo {
  version: string
  platform: 'darwin' | 'win32' | 'linux'
  /** The user's home folder, for showing paths as `~/…`. */
  homeDir: string
  /** The app can run models on this computer. */
  supported: boolean
  /** The device's languages in order of preference, as BCP 47 tags. */
  deviceLanguages: string[]
}

/** Commands the application menu sends to the interface. */
export type MenuCommand =
  | 'new-chat'
  | 'open-model'
  | 'toggle-sidebar'
  | 'toggle-model-panel'
  | 'open-settings'
  | 'open-about'
  | 'open-disclaimer'
