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
  /** A warning about loading all the weights into memory. */
  fullMemory?: boolean
  message: string
  hint?: string
}

// --- Models -----------------------------------------------------------------

/** `remote` is a model another computer serves; see `RemoteSource`. */
export type ModelFormat = 'mlx' | 'gguf' | 'remote' | 'unknown'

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
  /** For a GGUF model, the quantization's name, such as `Q4_K_M`. */
  name?: string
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
  /** It can be shown images: its files include an image encoder that the engine runs. */
  vision: boolean
}

/**
 * `partial`: larger than the graphics card's memory, so part of it runs on
 * the processor, more slowly. Only llama.cpp does that; MLX never needs to.
 */
export type MemoryFit = 'fits' | 'tight' | 'partial' | 'too-large'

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
  /** The model runs on an engine version that is installed the first time it loads. */
  needsEngineSetup: boolean
  /**
   * The Memory Saver presets this model runs with here. Empty for a model that
   * is not a mixture of experts, and absent when the engine cannot tell or help.
   */
  memorySaverPresets?: MemorySaverPreset[]
  /** The size of the draft model that Memory Saver downloads for it, to reply faster. */
  memorySaverDraftBytes?: number
  /** The 5 GB preset has no room for this model's images. */
  memorySaverImagesNeedMore?: boolean
  /** Nothing is at `path` any more: moved, deleted, or on a drive that is not connected. */
  missing?: boolean
  issues: Issue[]
  /** Set for a model another computer serves; `path` is then its address and id. */
  remote?: RemoteSource
  /**
   * For a GGUF model that reads images, the file with its image encoder (an
   * `mmproj` file) found beside it.
   */
  projectorPath?: string
}

export interface AdapterInfo {
  path: string
  name: string
  /** `fine_tune_type` from adapter_config.json (`lora`, `dora` or `full`), or `lora` for a GGUF adapter. */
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

/** The memory the engine keeps to, in decimal GB. */
export type MemorySaverPreset = 5 | 10 | 15
export type MemorySaverGB = 0 | MemorySaverPreset

/** Per-model choices applied when the engine starts. Off omits both fields. */
export interface MemorySaverSettings {
  /** Smaller temporary buffers, keeping the full weights and context. */
  compactMemory?: boolean
  /** SSD-backed expert paging, in decimal GB, on compatible MLX models only. */
  memorySaverGB?: MemorySaverGB
}

export interface GenerationParams extends MemorySaverSettings {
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

/**
 * The engine that runs models on this computer: MLX on a Mac with Apple
 * silicon, llama.cpp on Windows. MLX runs model folders, llama.cpp GGUF files.
 */
export type EngineKind = 'mlx' | 'llama'

/**
 * What llama.cpp computes with: NVIDIA's CUDA, OpenCL for the Adreno graphics
 * in a Snapdragon PC, Vulkan for any graphics card, the processor alone, or
 * Metal on a Mac.
 */
export type LlamaBackend = 'cuda' | 'opencl' | 'vulkan' | 'cpu' | 'metal'

/** Which llama.cpp build to use: the best one for this computer's graphics card, or a chosen one. */
export type BackendChoice = 'auto' | LlamaBackend

/** A graphics card llama.cpp can use, as it reports it. */
export interface GpuDevice {
  /** For example `NVIDIA GeForce RTX 4070`. */
  name: string
  /** Its memory, or null when it does not say. */
  memoryBytes: number | null
}

/** MLX installs in steps; llama.cpp only downloads and checks itself (`engine`, `verify`). */
export type InstallStep = 'tools' | 'python' | 'engine' | 'verify'

/** The engine as installed on this computer. */
export type EnvironmentState =
  | { phase: 'missing' }
  | { phase: 'installing'; step: InstallStep; detail: string | null }
  | ({
      phase: 'ready'
      /** For example `mlx-lm 0.32.3` or `llama.cpp 1.1.1`. */
      engineVersion: string
    } & (
      | {
          engine: 'mlx'
          /**
           * The app installed the Python environment, or it ships inside the
           * app (a Mac App Store copy), or the user chose their own.
           */
          source: 'managed' | 'bundled' | 'custom'
          pythonPath: string
          pythonVersion: string
        }
      | {
          engine: 'llama'
          backend: LlamaBackend
          /** The graphics cards it found; empty when it runs on the processor. */
          devices: GpuDevice[]
        }
    ))
  | { phase: 'failed'; error: AppError }

export interface LoadTarget extends MemorySaverSettings {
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
  | {
      phase: 'loading'
      target: LoadTarget
      startedAt: number
      /** Set while the draft model for Memory Saver is downloaded or checked. */
      preparingDraft?: boolean
      /** Set while the engine version this model needs is installed, before it loads. */
      setup: { step: InstallStep; detail: string | null } | null
    }
  | {
      phase: 'ready'
      target: LoadTarget
      api: LocalApi
      loadSeconds: number
      /** Memory the engine holds after loading, as it reports it. */
      memoryBytes: number | null
      /** Memory each token of context adds, as the engine measured it for this model. */
      contextBytesPerToken: number | null
      /** The model reads images, as the engine found when it loaded it. */
      acceptsImages: boolean
      /**
       * The context the engine set aside as it loaded, for one that cannot
       * grow it afterwards (llama.cpp): a longer context needs a reload. Null
       * when the engine grows it as a chat does (MLX), or for a remote model.
       */
      contextSize: number | null
    }
  | { phase: 'failed'; target: LoadTarget; error: AppError }

export interface LoadRequest {
  modelPath: string
  adapterPath: string | null
  params: GenerationParams
}

// --- Model library ----------------------------------------------------------

/** What a model in the download list is best at, in a word. */
export type ModelStrength = 'everyday' | 'reasoning' | 'coding' | 'lightweight'

/** What a model in the download list can do, from its chat template and config. */
export interface CatalogCapabilities {
  thinking: boolean
  vision: boolean
  tools: boolean
}

/** A model the app offers to download from Hugging Face. */
export interface CatalogModel {
  id: string
  name: string
  /** Who made it, such as Google. */
  maker: string
  /** The Hugging Face repository the files come from. */
  repo: string
  /** The commit the download is pinned to, so everyone gets the files that were checked. */
  revision: string
  /** The original model, whose page has its licence and description. */
  sourceRepo: string
  license: string
  /** Every file the app downloads for it. */
  sizeBytes: number
  architecture: string
  strength: ModelStrength
  /** One or two sentences from the original model's card, in English. */
  description: string
  /** In billions. `active` is set for a mixture-of-experts model. */
  parameters: { total: number; active: number | null }
  /** The longest context the model was built for, in tokens. */
  contextWindow: number | null
  capabilities: CatalogCapabilities
  /** When the original model was published, as YYYY-MM-DD. */
  released: string
}

/** A model folder in the models folder. */
export interface LibraryModel {
  path: string
  name: string
  sizeBytes: number
  /** The download-list entry it came from, or null for a folder put there another way. */
  catalogId: string | null
}

export type DownloadState =
  /** Queued behind another download. */
  | { phase: 'waiting'; receivedBytes: number; totalBytes: number }
  | {
      phase: 'downloading'
      receivedBytes: number
      totalBytes: number
      /** Null until there is enough to measure. */
      bytesPerSecond: number | null
    }
  /** Stopped part-way, for example by quitting the app. It continues where it stopped. */
  | { phase: 'paused'; receivedBytes: number; totalBytes: number }
  | { phase: 'failed'; receivedBytes: number; totalBytes: number; error: AppError }

export interface LibraryState {
  /** Where downloads are saved. */
  folder: string
  catalog: CatalogModel[]
  models: LibraryModel[]
  /** Downloads that have not finished, by download-list id. */
  downloads: Record<string, DownloadState>
  /** Free space on the disk that holds the folder, or null when unknown. */
  freeBytes: number | null
  /** GPU memory a model can use, for showing what fits. Null until the engine is set up. */
  memoryLimitBytes: number | null
  memorySaverAvailable?: boolean
  /**
   * System memory a model can also spill into, more slowly, beside a
   * graphics card. 0 when it cannot, as on a Mac.
   */
  memorySpillBytes: number
}

// --- Chats ------------------------------------------------------------------

export interface ReplyStats {
  /** USD charged for this reply, when the provider reports it. */
  costUsd?: number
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
  /** Files sent with the message. Left out when there are none. */
  attachments?: Attachment[]
}

/** A file sent with a message: a document goes to the model as its text, an image as a picture. */
export type Attachment = DocumentAttachment | ImageAttachment

export interface DocumentAttachment {
  kind: 'document'
  name: string
  /** The size of the file as it was attached. */
  sizeBytes: number
  /** The text read from the file, with pages and slides marked by number. */
  text: string
}

export interface ImageAttachment {
  kind: 'image'
  name: string
  sizeBytes: number
  /** The picture as a `data:` URL, scaled down first if it was large. */
  dataUrl: string
  width: number
  height: number
}

export interface AssistantMessage {
  lane?: 'local' | 'openrouter'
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
  /**
   * Said by the model as it finished loading, before the conversation began.
   * It is shown, but never sent back to the model.
   */
  greeting?: boolean
  /** What the agent did for this reply. `content` is then its closing message. */
  agent?: AgentWork
}

export type ChatMessage = UserMessage | AssistantMessage

export interface OpenRouterModel {
  id: string
  name: string
  contextWindow: number | null
  maxReply: number | null
  images: boolean
  /** Advertised USD per million text tokens. Null means variable or unknown. */
  inputPrice: number | null
  outputPrice: number | null
  free: boolean
  parameters: string[]
}

export interface LocalChatModel {
  path: string
  adapter: string | null
  name: string
}

export interface OpenRouterChat {
  model: OpenRouterModel
  local?: LocalChatModel
}

export interface Chat {
  openRouter?: OpenRouterChat
  /** Set when the model works in a folder, as an agent. */
  agent?: AgentSetup
  id: string
  title: string
  createdAt: number
  updatedAt: number
  messages: ChatMessage[]
}

export type ChatSummary = Pick<Chat, 'id' | 'title' | 'updatedAt'> & {
  destination?: 'openrouter' | 'comparison'
  /** The folder an agent chat works in. */
  folder?: string
}

/** Part of a message in the OpenAI format: text, or an image as a `data:` URL. */
export type ContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } }

export interface ChatRequest {
  messages: { role: 'user' | 'assistant'; content: string | ContentPart[] }[]
  params: GenerationParams
  /** Keep writing the final assistant message instead of starting a new reply. */
  continueLast?: boolean
}

export type ChatStreamEvent = { streamId: string } & (
  | { type: 'reading'; processed: number; total: number }
  /** The agent's model writes a step, which shows once it is complete. */
  | { type: 'writing'; tokens: number }
  | { type: 'delta'; content: string; reasoning: string }
  /**
   * The agent's steps from `from` on are now these. `settled` means the text
   * and thinking streamed so far are among them, so the live copy is dropped.
   */
  | { type: 'agent-items'; from: number; items: AgentItem[]; settled?: true }
  /** Sent once as the agent finishes, before `done` or `error`. */
  | { type: 'agent-result'; result: AgentResult }
  | { type: 'done'; stopped?: boolean; finishReason: FinishReason | null; stats: ReplyStats | null }
  | { type: 'error'; error: AppError }
)

// --- Agent ------------------------------------------------------------------

/**
 * How much the agent may do by itself in its folder. `ask`: it asks before
 * every change and command. `auto`: it changes files and runs commands kept
 * to the folder without asking, and asks for anything that reaches further.
 */
export type AgentMode = 'ask' | 'auto'

export interface AgentSetup {
  /** The folder the user chose for it to work in. */
  folder: string
  mode: AgentMode
}

export type AgentStepKind =
  | 'read'
  | 'list'
  | 'search'
  | 'write'
  | 'edit'
  | 'move'
  | 'delete'
  | 'folder'
  | 'sum'
  | 'command'
  | 'connector'
  | 'other'

/**
 * What a command may reach. `folder`: the chosen folder, and no network.
 * `internet`: the folder and the internet. `full`: everything the user can,
 * the only kind there is where the system has no sandbox for commands.
 */
export type CommandAccess = 'folder' | 'internet' | 'full'

/**
 * What the user should know before they allow a step: `noUndo` when something
 * it may change could not be put back, `hook` when Git would run the file by
 * itself later.
 */
export type AgentWarning = 'noUndo' | 'hook'

export type AgentStepStatus =
  /** The model is still writing the step. */
  | 'preparing'
  /** Waits for the user's answer. */
  | 'asking'
  | 'running'
  | 'done'
  | 'failed'
  /** The user did not allow it. */
  | 'refused'
  | 'stopped'

/** A change to one file. Paths are relative to the agent's folder. */
export interface FileChange {
  path: string
  kind: 'created' | 'changed' | 'deleted' | 'moved'
  /** Where a moved file was. */
  from?: string
  added: number
  removed: number
  /** The changed lines as a unified diff; null for a file that is not text, or too large. */
  diff: string | null
}

export interface AgentStep {
  kind: 'step'
  id: string
  step: AgentStepKind
  /** What it works on: a path, a command, the text searched for, or a connector's tool. */
  subject: string
  /** The connector a `connector` step uses. */
  connector?: string
  /** Set for a `command`. */
  access?: CommandAccess
  /** The model's reason, or a connector call's input, shown when it asks. */
  detail?: string
  /** Set while it asks. */
  warning?: AgentWarning
  status: AgentStepStatus
  /** What came back, shortened. */
  output: string
  changes: FileChange[]
  seconds: number | null
}

/** One part of an agent's reply, in the order it happened. */
export type AgentItem =
  | { kind: 'text'; text: string }
  | { kind: 'thinking'; text: string; seconds: number | null }
  /** The earlier conversation was summarised to make room. */
  | { kind: 'compacted' }
  | AgentStep

export interface AgentResult {
  /** Where the reply ends in the agent's own record of the conversation, to go on from. */
  leaf: string | null
  /** The files this reply left changed, all told. */
  changedFiles: number
  /** Some of the changes were not kept a copy of, so they cannot be undone. */
  partial?: true
}

export interface AgentWork extends AgentResult {
  items: AgentItem[]
  /** The folder it worked in, as the chat may work in another by now. */
  folder?: string
  /** Every change was undone. */
  undone?: true
  /** The changes were undone, but not of these files: they had changed since. Undoing can be tried again. */
  left?: string[]
}

/** An earlier message, for the agent's record of the conversation. */
export interface AgentHistoryEntry {
  role: 'user' | 'assistant'
  content: string
  leaf?: string | null
  undone?: true
  left?: string[]
}

export interface AgentRequest {
  streamId: string
  chatId: string
  /** The reply this fills, which its changes are undone by. */
  messageId: string
  setup: AgentSetup
  /** An OpenRouter model's id, or null for the loaded model. */
  openRouterModel: string | null
  history: AgentHistoryEntry[]
  text: string
  /** Pictures sent with the message, as `data:` URLs. */
  images: string[]
  params: GenerationParams
}

/** The user's answer to a step that asks. `always` holds for the rest of the chat. */
export type AgentAnswer = 'once' | 'always' | 'no'

export interface AgentUndoResult {
  /** Files put back as they were. */
  restored: number
  /** Files left alone, because they changed again since or no copy was kept. */
  skipped: string[]
  /** The name of the folder with what was there until then, and whether it is in the Trash or still beside the files. */
  replaced?: { name: string; trashed: boolean }
  /** The copies are deleted by now, so nothing was put back. */
  gone?: true
}

/** A PDF or Office file the agent reads, for the window to take the text out of. */
export interface DocumentRequest {
  id: string
  name: string
  data: Uint8Array
}

/** Its text, or a word for why there is none, such as `noText` or `locked`. */
export type DocumentRead = { text: string } | { problem: string }

/** A service or program that gives the agent more tools, through the Model Context Protocol. */
export interface Connector {
  id: string
  /** What the user calls it. */
  name: string
  enabled: boolean
  /** A web address, or a program on this computer. */
  target: { type: 'web'; url: string } | { type: 'program'; command: string; args: string[] }
  /** The names of the headers or environment variables set for it. The values stay in the app core. */
  secrets: string[]
  /** What it said when it was last checked. */
  check: ConnectorCheck | null
}

export type ConnectorCheck =
  | { state: 'connected'; tools: string[] }
  | { state: 'sign-in' }
  | { state: 'failed'; reason: string }

/** A connector as the user types it. A secret with a null value keeps the one saved. */
export interface ConnectorDraft {
  id: string | null
  name: string
  target: Connector['target']
  secrets: { name: string; value: string | null }[]
}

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
  /** Set for a model another computer serves. */
  remote?: RemoteSource
}

// --- Network ------------------------------------------------------------------

/** Which app serves models at an address, as far as it tells. */
export type ServerKind = 'monstarx' | 'lmstudio' | 'ollama' | 'other'

/** Where a model served by another computer is, for reaching it again. */
export interface RemoteSource {
  /** The API's base, such as `http://192.168.1.20:8090/v1`. */
  baseUrl: string
  /** What the server calls the model. */
  modelId: string
  kind: ServerKind
  /** The computer, as it was found or typed: `192.168.1.20` or `studio.local`. */
  host: string
}

/** A server's answer: which app it is and the models it offers. */
export interface ServerSummary {
  baseUrl: string
  host: string
  kind: ServerKind
  models: RemoteModelSummary[]
}

export interface RemoteModelSummary {
  id: string
  name: string
  contextWindow: number | null
  acceptsImages: boolean
}

/** A server found on this network, ready to connect to. */
export interface FoundServer {
  /** Its name on the network, or its address. */
  name: string
  /** What to connect to: a host and a port. */
  address: string
  kind: ServerKind
  /** It runs on this computer. */
  local: boolean
}

export type ShareState =
  | { phase: 'off' }
  | {
      phase: 'on'
      port: number
      /** The addresses other computers can use, such as `http://192.168.1.20:8090`. */
      addresses: string[]
      /** The computers using the shared model now, the most recent first. */
      clients: ShareClient[]
    }
  | { phase: 'failed'; error: AppError }

/** A computer using the model shared from here. */
export interface ShareClient {
  /** Its address on this network, such as `192.168.1.23`. */
  address: string
  /** The computer's name, which another MonstarX Studio gives; null for other apps. */
  name: string | null
  /** The app it uses, as its requests name it, such as `MonstarX Studio` or `curl`. */
  app: string | null
  /** It keeps a connection open while it uses the model, as MonstarX Studio does. */
  present: boolean
  /** Replies being written for it now. */
  replying: number
  /** When it last asked for something, in milliseconds since 1970. */
  lastSeenAt: number
}

/** Sharing as Settings shows it: whether it is on, and the key other computers need. */
export interface ShareInfo {
  state: ShareState
  key: string
}

export interface Settings {
  theme: Theme
  /** Preferred port for the local API. */
  apiPort: number
  /** A Python interpreter to use instead of the environment the app manages. */
  customPython: string | null
  /** Where downloaded models are saved, or null for the Models folder in the user's home. */
  modelsFolder: string | null
  recentModels: RecentModel[]
  /** Generation settings remembered per model folder. */
  modelParams: Record<string, GenerationParams>
  sidebarOpen: boolean
  /** Look for a new version at start-up and every few hours. */
  checkForUpdates: boolean
  /** Have a model say hello as it finishes loading, which also warms it up. */
  greetOnLoad: boolean
  /** The app's language, or `system` to follow the device. */
  language: LanguageSetting
  /** The version of the disclaimer the user accepted, or null before they have. */
  acceptedDisclaimer: string | null
  /** Share the loaded model with other computers on this network. Off unless turned on. */
  shareOnNetwork: boolean
  /**
   * Show the app in the menu bar (the system tray on Windows), and keep it
   * running there when its window closes.
   */
  menuBar: boolean
  /** When the app opens at login, start in the menu bar without a window. Needs `menuBar`. */
  startInMenuBar: boolean
  /** The model to load whenever the app starts, or null for none. */
  startupModel: StartupModel | null
  /** The llama.cpp build to run, on a computer that runs llama.cpp. */
  llamaBackend: BackendChoice
}

/** A model the app loads as it starts, with its adapter if it has one. */
export interface StartupModel {
  modelPath: string
  adapterPath: string | null
}

/** The settings the interface may change directly. The rest change through app-core actions. */
export type EditableSettings = Pick<
  Settings,
  | 'theme'
  | 'apiPort'
  | 'modelParams'
  | 'sidebarOpen'
  | 'checkForUpdates'
  | 'greetOnLoad'
  | 'language'
  | 'acceptedDisclaimer'
  | 'menuBar'
  | 'startInMenuBar'
  | 'startupModel'
  | 'llamaBackend'
>

/** Whether the app opens when the user logs in. The system keeps this, not the settings file. */
export interface LoginItemState {
  /** It can be set: not when the app runs from source, where the system would open Electron itself. */
  available: boolean
  enabled: boolean
  /** macOS waits for the user to allow it in System Settings, under Login Items. */
  needsApproval: boolean
  /**
   * Only the system's settings turn it on and off, as for a Microsoft Store
   * copy, whose startup task Windows Settings controls under Apps › Startup.
   */
  inSystemSettings: boolean
}

export interface AppInfo {
  version: string
  platform: 'darwin' | 'win32' | 'linux'
  /** The user's home folder, for showing paths as `~/…`. */
  homeDir: string
  /** The app can run models on this computer. */
  supported: boolean
  /** The engine that runs models here, or null where none can. */
  engine: EngineKind | null
  /** The llama.cpp builds there are for this computer, best first; empty where MLX runs. */
  backends: LlamaBackend[]
  /**
   * The store this copy came from, which keeps it up to date: the Mac App
   * Store or the Microsoft Store. Null for a copy from GitHub, which updates itself.
   */
  store: 'mac' | 'windows' | null
  /** The device's languages in order of preference, as BCP 47 tags. */
  deviceLanguages: string[]
}

/** Commands the application menu and the menu bar icon send to the interface. */
export type MenuCommand =
  | 'new-chat'
  | 'open-model'
  | 'open-models'
  | 'toggle-sidebar'
  | 'toggle-model-panel'
  | 'open-settings'
  | 'open-about'
  | 'open-disclaimer'
