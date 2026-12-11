/**
 * Reads what llama-server prints while it loads a model: the memory it sets
 * aside, and the errors that explain a failed load.
 *
 * llama.cpp allocates everything a model needs while loading: the weights, a
 * cache that holds the whole context, and working buffers. At log verbosity 4
 * it prints each allocation, per device:
 *
 *     load_tensors:  CUDA0 model buffer size =  4096.00 MiB
 *     llama_kv_cache:       CUDA0 KV buffer size =   896.00 MiB
 *     sched_reserve:       CUDA0 compute buffer size =    72.21 MiB
 *
 * Their sum is what the model takes, and nothing grows afterwards, so it is
 * measured once.
 */

/** A log line without llama.cpp's timestamp and level prefix (`0.00.202.385 I `). */
const PREFIX = /^\d+\.\d+\.\d+\.\d+ [A-Z] /
const BUFFER = /\b(\S+?)\s+(model|KV|RS|compute|output) buffer size\s*=\s*([\d.]+) MiB/
const MIB = 1024 * 1024

export class LoadMemory {
  /** The model's weights and working buffers. */
  private fixedBytes = 0
  /** The cache that holds the context: it scales with the context size. */
  private contextBytes = 0

  /** Takes one line of the log; returns true when it was about memory. */
  read(line: string): boolean {
    const match = BUFFER.exec(line.replace(PREFIX, ''))
    if (!match) return false
    const bytes = Math.round(Number(match[3]) * MIB)
    if (match[2] === 'KV' || match[2] === 'RS') this.contextBytes += bytes
    else this.fixedBytes += bytes
    return true
  }

  /** All the memory the model takes, or null when the log said nothing about it. */
  get totalBytes(): number | null {
    const total = this.fixedBytes + this.contextBytes
    return total > 0 ? total : null
  }

  /** The memory the model takes apart from its context cache. */
  get withoutContextBytes(): number | null {
    return this.fixedBytes > 0 ? this.fixedBytes : null
  }

  /** What each token of context costs, from the cache made for `contextLength` tokens. */
  bytesPerToken(contextLength: number): number | null {
    return this.contextBytes > 0 && contextLength > 0
      ? Math.round(this.contextBytes / contextLength)
      : null
  }
}

/** llama.cpp marks errors with `E` after the timestamp. */
export function isErrorLine(line: string): boolean {
  return /^\d+\.\d+\.\d+\.\d+ E /.test(line)
}

/** The text of an error line, without its timestamp, level and source. */
export function errorText(line: string): string {
  return line
    .replace(PREFIX, '')
    .replace(/^(?:\w+\s+)?\w+:\s+/, '')
    .trim()
}
