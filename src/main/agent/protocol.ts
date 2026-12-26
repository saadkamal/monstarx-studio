/**
 * What the app core and the agent's process say to each other.
 *
 * The agent runs in a process of its own: a long command, a stuck search or a
 * crash in it leaves the app and the chat untouched, and stopping it for good
 * is always possible.
 */

import type {
  AgentAnswer,
  AgentHistoryEntry,
  AgentMode,
  ChatStreamEvent,
  ConnectorCheck,
  DocumentRead,
} from '@shared/types'

/** Where a reply's requests go, and how. Keys travel in memory only. */
export interface ModelRoute {
  baseUrl: string
  modelId: string
  name: string
  /** Null for a server that needs none. */
  apiKey: string | null
  headers: Record<string, string>
  contextLength: number
  replyLength: number
  images: boolean
  /** Fields for every request: sampling, and the engine's own extensions. */
  body: Record<string, unknown>
}

/** A connector with its secrets filled in. */
export interface ConnectorLaunch {
  id: string
  /** What the model and the harness call it: letters, digits and `_`. */
  name: string
  /** What the user calls it. */
  title: string
  target: { type: 'web'; url: string } | { type: 'program'; command: string; args: string[] }
  secrets: Record<string, string>
  /** Offer its tools at once, rather than let the model search for them among many. */
  direct: boolean
}

export interface AgentSpace {
  /** The harness's entry point. */
  harness: string
  /** The chat's folder. */
  folder: string
  /** Files the harness keeps for itself. */
  home: string
  /** The chat's record of the conversation. */
  session: string
  /** Holds a folder of copies for each reply, by its id. */
  changes: string
  /** Temporary files of its commands. */
  temp: string
  /** What its commands download, kept for the folder they work in. */
  cache: string
  /** The full text of long outputs. Commands can read it, but not change it. */
  output: string
  /** For what runs outside the sandbox: connectors, and commands with full access. Nothing in it can write here. */
  outside: string
  systemTemp: string
  connectors: ConnectorLaunch[]
  /** Sign-ins to connectors, as the harness keeps them. */
  signIns: string
  /** Connectors that did not connect in time before, by their id. Nothing waits for them. */
  late: string[]
  /** What the user allowed for the rest of the chat, as `grantFor` names it. */
  allowed: string[]
}

export interface AgentPrompt {
  streamId: string
  messageId: string
  mode: AgentMode
  history: AgentHistoryEntry[]
  text: string
  images: string[]
  systemPrompt: string
  route: ModelRoute
}

export type ToAgent =
  | { type: 'open'; space: AgentSpace }
  | { type: 'prompt'; prompt: AgentPrompt }
  | { type: 'answer'; stepId: string; answer: AgentAnswer }
  /** The text of a document it asked for. */
  | { type: 'document'; id: number; result: DocumentRead }
  | { type: 'stop' }
  /** Ends its commands, then itself. */
  | { type: 'quit' }
  /** Connects to one connector and reports what it offers. */
  | { type: 'check'; connector: string; signIn: boolean }

export type FromAgent =
  /** The process has started and listens. */
  | { type: 'started' }
  | { type: 'event'; event: ChatStreamEvent }
  /** A step waits for the user, who may be looking elsewhere. */
  | { type: 'asking' }
  /** A document whose text the window has to take out. */
  | { type: 'read-document'; id: number; name: string; data: Uint8Array }
  /** A sign-in to a connector that is new, renewed or, with null, gone. */
  | { type: 'sign-in'; key: string; state: unknown }
  /** The connectors that did not connect in time, by their id: all of them, each time. */
  | { type: 'late'; connectors: string[] }
  /** Something the user allowed for the rest of the chat. */
  | { type: 'allowed'; grant: string }
  /** A connector's sign-in page, for the user's browser. */
  | { type: 'open-url'; url: string }
  | { type: 'checked'; result: ConnectorCheck }
