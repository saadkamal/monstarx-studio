/** Runs a command to completion and collects what it printed. */

import { spawn } from 'node:child_process'
import { createLineSplitter, LogBuffer } from './lines'

export interface RunOptions {
  env?: NodeJS.ProcessEnv
  /** Called for every line of output, stdout and stderr alike. */
  onLine?: (line: string) => void
  timeoutMs?: number
}

export class CommandError extends Error {
  constructor(
    message: string,
    /** The last lines the command printed. */
    readonly output: string,
  ) {
    super(message)
    this.name = 'CommandError'
  }
}

const OUTPUT_LINES_KEPT = 200

/** Resolves with the command's output, or rejects with a `CommandError` when it fails. */
export function run(command: string, args: string[], options: RunOptions = {}): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new LogBuffer(OUTPUT_LINES_KEPT)
    const child = spawn(command, args, {
      env: options.env ?? process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    })

    const splitter = createLineSplitter((line) => {
      output.push(line)
      options.onLine?.(line)
    })
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => splitter.push(chunk))
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => splitter.push(chunk))

    let timedOut = false
    const timer = options.timeoutMs
      ? setTimeout(() => {
          timedOut = true
          child.kill('SIGKILL')
        }, options.timeoutMs)
      : null

    child.once('error', (error) => {
      if (timer) clearTimeout(timer)
      reject(new CommandError(`${command} could not be started: ${error.message}`, ''))
    })
    child.once('close', (code) => {
      if (timer) clearTimeout(timer)
      splitter.flush()
      const text = output.tail().join('\n')
      if (code === 0) resolve(text)
      else if (timedOut) reject(new CommandError(`${command} took too long and was stopped.`, text))
      else reject(new CommandError(`${command} exited with code ${code}.`, text))
    })
  })
}
