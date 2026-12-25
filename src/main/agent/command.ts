/**
 * Runs one command on a Mac, and ends everything it started once it is over.
 *
 * What a command changes is found by comparing the folder before and after
 * it. A program it left running would change files later, unseen, or
 * while the user is asked about the next step.
 */

import { spawn } from 'node:child_process'
import { constants } from 'node:os'
import type { BashOperations } from '@earendil-works/pi-coding-agent'

/** How long to wait for the last output when a program got away from its group and holds on to it. */
const LAST_OUTPUT_MS = 500

/** `wrap` gives the program to start for a command, with its arguments. */
export function commandRunner(wrap: (command: string) => string[]): BashOperations {
  return {
    exec: (command, cwd, { onData, signal, timeout, env }) =>
      new Promise((resolve, reject) => {
        if (signal?.aborted) {
          reject(new Error('aborted'))
          return
        }
        const [program = '/bin/bash', ...args] = wrap(command)
        const child = spawn(program, args, {
          cwd,
          env,
          detached: true, // a group of its own
          stdio: ['ignore', 'pipe', 'pipe'],
        })
        let failure: Error | null = null
        let last: ReturnType<typeof setTimeout> | undefined
        const endAll = () => {
          // Held first, so that none of them starts another while the others end.
          for (const name of ['SIGSTOP', 'SIGKILL'] as const) {
            try {
              if (child.pid) process.kill(-child.pid, name)
            } catch {
              // Nothing is left of the group.
            }
          }
        }
        const fail = (reason: string) => {
          failure ??= new Error(reason)
          endAll()
        }
        const onAbort = () => fail('aborted')
        const timer = timeout ? setTimeout(() => fail(`timeout:${timeout}`), timeout * 1000) : null
        signal?.addEventListener('abort', onAbort, { once: true })

        const finish = () => {
          clearTimeout(last)
          if (timer) clearTimeout(timer)
          signal?.removeEventListener('abort', onAbort)
          child.stdout.destroy()
          child.stderr.destroy()
          if (failure) reject(failure)
          else {
            const { exitCode, signalCode } = child
            resolve({
              exitCode: exitCode ?? 128 + (signalCode ? constants.signals[signalCode] : 0),
            })
          }
        }
        for (const stream of [child.stdout, child.stderr]) {
          stream.on('data', onData)
        }
        child.on('error', (error) => {
          failure ??= error
          finish()
        })
        child.on('exit', () => {
          endAll()
          last = setTimeout(finish, LAST_OUTPUT_MS)
        })
        child.on('close', finish)
      }),
  }
}
