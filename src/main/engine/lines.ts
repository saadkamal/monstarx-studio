/** Line handling for the output of child processes. */

/**
 * Turns a stream of text chunks into whole lines. Carriage returns count as
 * line ends, so each progress-bar redraw arrives as its own line.
 */
export function createLineSplitter(onLine: (line: string) => void) {
  let pending = ''
  return {
    push(chunk: string): void {
      pending += chunk
      const lines = pending.split(/\r\n|\n|\r/)
      pending = lines.pop() ?? ''
      for (const line of lines) if (line.trim() !== '') onLine(line)
    },
    flush(): void {
      if (pending.trim() !== '') onLine(pending)
      pending = ''
    },
  }
}

/** Keeps the most recent lines of a log. */
export class LogBuffer {
  private lines: string[] = []

  constructor(private readonly capacity: number) {}

  push(line: string): void {
    this.lines.push(line)
    if (this.lines.length > this.capacity) this.lines.splice(0, this.lines.length - this.capacity)
  }

  clear(): void {
    this.lines = []
  }

  /** The last `count` lines, oldest first. */
  tail(count = this.capacity): string[] {
    return this.lines.slice(-count)
  }
}
