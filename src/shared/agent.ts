/** What the interface and the app core both need to know about agent chats. */

import type { AgentItem, FileChange, GenerationParams, ModelInfo, OpenRouterModel } from './types'

/** Below this, an agent has to shorten the conversation so often that it loses track. */
export const COMFORTABLE_CONTEXT = 32_768
/** A reply that writes a whole file needs more room than one that only talks. */
const AGENT_REPLY_LENGTH = 16_384

/** An agent works through tools, so its model has to know how to call them. */
export function canUseTools(model: ModelInfo): boolean {
  // A server that is none of the known ones does not say; it answers with an error if it cannot.
  return model.capabilities.tools || model.remote?.kind === 'other'
}

export function hostedCanUseTools(model: OpenRouterModel): boolean {
  return model.parameters.includes('tools')
}

/** The most tokens for each turn of the agent: the user's setting, or more where there is room. */
export function agentReplyLength(
  params: Pick<GenerationParams, 'contextLength' | 'replyLength'>,
): number {
  const room = Math.floor(params.contextLength / 2)
  return Math.max(params.replyLength, Math.min(AGENT_REPLY_LENGTH, room))
}

/** The context to offer when the one set is small: comfortable, or all the model has. */
export function comfortableContext(
  params: Pick<GenerationParams, 'contextLength'>,
  contextWindow: number | null,
): number | null {
  const best = Math.min(COMFORTABLE_CONTEXT, contextWindow ?? COMFORTABLE_CONTEXT)
  return params.contextLength < best ? best : null
}

/** The last part of a path, on any system. */
export function folderName(path: string): string {
  return path.split(/[\\/]/).filter(Boolean).at(-1) ?? path
}

/** A command as it would be typed in a terminal, from its parts. */
export function joinCommand(parts: string[]): string {
  return parts.map((part) => (part === '' || /[\s'"]/.test(part) ? quoted(part) : part)).join(' ')
}

function quoted(part: string): string {
  if (!part.includes('"')) return `"${part}"`
  if (!part.includes("'")) return `'${part}'`
  return part
    .split('"')
    .map((piece) => `"${piece}"`)
    .join(`'"'`)
}

/**
 * Text the user decides on, with the characters that would not show made
 * visible: some turn the text after them around, so that it reads as
 * something else than what will run.
 */
export function revealHidden(text: string): string {
  return text.replace(HIDDEN, (char) => {
    const code = char.codePointAt(0) ?? 0
    return `\\u{${code.toString(16).toUpperCase()}}`
  })
}

/**
 * Control and format characters, except new lines and tabs, and the joiners
 * that Persian, some Indian languages and emoji are written with.
 */
const HIDDEN =
  /(?![\n\t])(?!(?<=[^\0-\x7F])[\u200C\u200D])[\p{Cc}\p{Cf}\u2028\u2029\u115F\u1160\u3164]/gu

/** Every file a reply left different, in the order it first touched them, and whether it is still there. */
export function changedFiles(items: AgentItem[]): { path: string; deleted: boolean }[] {
  const files = new Map<string, { deleted: boolean; before: boolean }>()
  const changes: FileChange[] = items.flatMap((item) =>
    item.kind === 'step' && (item.status === 'done' || item.step === 'command') ? item.changes : [],
  )
  for (const { path, from, kind } of changes) {
    // Whether there was a file of this name before the reply.
    const before = files.get(path)?.before ?? kind !== 'created'
    if (from) {
      // It is one file, under its new name.
      const own = files.get(from)
      files.delete(from)
      files.set(path, { deleted: false, before: own?.before ?? true })
    } else if (kind === 'deleted' && !before) files.delete(path)
    else files.set(path, { deleted: kind === 'deleted', before })
  }
  return [...files].map(([path, { deleted }]) => ({ path, deleted }))
}
