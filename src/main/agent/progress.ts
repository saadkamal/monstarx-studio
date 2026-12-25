/**
 * Reads the engine's progress notes out of its replies.
 *
 * While it reads a long conversation or writes a tool call, the app's engine
 * sends comments in the stream, such as `: keepalive 512/4096`. The agent
 * harness skips comments, so they are picked out on their way to it.
 */

export type Progress =
  | { type: 'reading'; processed: number; total: number }
  /** A tool call is being written; it arrives only when it is complete. */
  | { type: 'writing'; tokens: number }

/** A comment line of the stream, without the colon it starts with. */
export function readProgress(comment: string): Progress | null {
  const [, processed, total] = /^keepalive (\d+)\/(\d+)$/.exec(comment) ?? []
  if (processed && total) {
    return { type: 'reading', processed: Number(processed), total: Number(total) }
  }
  const [, tokens] = /^tool-call (\d+)$/.exec(comment) ?? []
  return tokens ? { type: 'writing', tokens: Number(tokens) } : null
}

/** `fetch`, telling of the progress notes in every event stream it returns. */
export function withProgress(
  base: typeof fetch,
  onProgress: (progress: Progress) => void,
): typeof fetch {
  return async (input, init) => {
    const response = await base(input, init)
    const type = response.headers.get('content-type') ?? ''
    if (!response.body || !type.includes('text/event-stream')) return response
    const decoder = new TextDecoder()
    let line = ''
    const watched = response.body.pipeThrough(
      new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
        transform(bytes, controller) {
          const lines = (line + decoder.decode(bytes, { stream: true })).split('\n')
          line = lines.pop() ?? ''
          for (const each of lines) {
            const progress = each.startsWith(':') ? readProgress(each.slice(1).trim()) : null
            if (progress) onProgress(progress)
          }
          controller.enqueue(bytes)
        },
      }),
    )
    const { status, statusText, headers } = response
    return new Response(watched, { status, statusText, headers })
  }
}
