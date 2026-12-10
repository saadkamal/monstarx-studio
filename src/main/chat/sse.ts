/**
 * An incremental parser for server-sent events, the format OpenAI-compatible
 * servers stream replies in. Messages are separated by a blank line; `data:`
 * lines carry the payload and lines starting with `:` are comments, which
 * mlx-lm uses to report progress while it reads a long prompt.
 */

export type SseMessage = { kind: 'data'; data: string } | { kind: 'comment'; text: string }

const MESSAGE_BREAK = /\r?\n\r?\n/

export function createSseParser(onMessage: (message: SseMessage) => void) {
  let pending = ''
  return {
    /** Feeds the next piece of the response body; chunks may split anywhere. */
    push(chunk: string): void {
      pending += chunk
      const blocks = pending.split(MESSAGE_BREAK)
      pending = blocks.pop() ?? ''
      for (const block of blocks) parseBlock(block, onMessage)
    },
  }
}

function parseBlock(block: string, onMessage: (message: SseMessage) => void): void {
  const data: string[] = []
  for (const line of block.split(/\r?\n/)) {
    if (line.startsWith(':')) {
      onMessage({ kind: 'comment', text: line.slice(1).trim() })
    } else if (line.startsWith('data:')) {
      // The format allows one optional space after the colon.
      data.push(line.slice(line.charAt(5) === ' ' ? 6 : 5))
    }
  }
  if (data.length > 0) onMessage({ kind: 'data', data: data.join('\n') })
}
