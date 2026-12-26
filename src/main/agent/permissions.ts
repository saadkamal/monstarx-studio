/** When the agent asks before it acts, and what an answer covers. */

import type { AgentMode, AgentWarning, CommandAccess } from '@shared/types'

export type Action =
  | { type: 'files'; warning?: AgentWarning }
  | { type: 'command'; access: CommandAccess; command: string; warning?: AgentWarning }
  /** `tool` includes the connector it belongs to. */
  | { type: 'connector'; tool: string }

/**
 * Whether the user is asked first. Reading in the folder never asks, so it is
 * not an action here. Working on its own covers what stays in the folder and
 * can be undone. A command that reaches further always asks, and so does a
 * connector: even one that only looks something up is told what to look for,
 * which can be anything the agent has read.
 */
export function asksFirst(action: Action, mode: AgentMode): boolean {
  if (mode === 'ask' || warningOf(action)) return true
  switch (action.type) {
    case 'files':
      return false
    case 'command':
      return action.access !== 'folder'
    case 'connector':
      return true
  }
}

/** Set when it could do what cannot be undone, or would take effect elsewhere. */
export const warningOf = (action: Action): AgentWarning | undefined =>
  action.type === 'connector' ? undefined : action.warning

/**
 * What "allow for this chat" allows from then on. A command that can do
 * anything the user can is only ever allowed word for word, and what comes
 * with a warning is not allowed by an answer that was given without one.
 */
export function grantFor(action: Action): string {
  const warning = warningOf(action)
  return warning ? `${kindOf(action)} (${warning})` : kindOf(action)
}

/** Whether what was allowed is a connector's tool. */
export const isForConnector = (grant: string): boolean => grant.startsWith('connector:')

function kindOf(action: Action): string {
  switch (action.type) {
    case 'files':
      return 'files'
    case 'command':
      return action.access === 'full'
        ? `command:full:${action.command}`
        : `command:${action.access}`
    case 'connector':
      return `connector:${action.tool}`
  }
}
