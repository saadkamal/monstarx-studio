/**
 * Runs one command on a Mac, and ends everything it started once it is over.
 *
 * What a command changes is found by comparing the folder before and after
 * it. A program it left running would change files later, unseen, or
 * while the user is asked about the next step.
 */

import { spawn } from 'node:child_process'
import type { Socket } from 'node:net'
import { constants } from 'node:os'
import type { BashOperations } from '@earendil-works/pi-coding-agent'

/** How long to wait for the last output when a program got away from its group and holds on to it. */
const LAST_OUTPUT_MS = 500
/** How long what is in the sandbox gets to end itself before its group is ended. */
const SWEEP_MS = 300

/**
 * Runs the command, `$1`, within the sandbox, and ends all that is in there
 * with it, itself included, when the command ends or the app closes the pipe,
 * 3. So it first writes there how the command ended.
 *
 * A program can leave its group and its parent, but not its sandbox, and from
 * within one a signal to everybody reaches only what is in the same. That is
 * tried on the app first, `$2`, while it is sure to be there: unless the
 * system refuses it, nothing is ever sent.
 */
const SWEEPER = `
case "$(LC_ALL=C kill -0 "$2" 2>&1)" in *'not permitted'*) held=1 ;; *) held= ;; esac
sweep() { [ -z "$held" ] || kill -KILL -1 2>/dev/null; }
{ read -r _ <&3; sweep; } >/dev/null 2>&1 &
/bin/bash -c "$1" 3<&-
code=$?
echo "$code" >&3
sweep
exit "$code"
`

/** How to start a command: the program with its arguments, and whether it is swept up after. */
export interface Start {
  program: string[]
  sweeps: boolean
}

/** Runs a command in the sandbox that `sandbox` starts a program in. */
export const sandboxed = (sandbox: string[], command: string): Start => ({
  program: [...sandbox, '/bin/bash', '-c', SWEEPER, 'bash', command, `${process.pid}`],
  sweeps: true,
})

/** Runs a command with all the user has. */
export const unsandboxed = (command: string): Start => ({
  program: ['/bin/bash', '-c', command],
  sweeps: false,
})

export function commandRunner(start: (command: string) => Start): BashOperations {
  return {
    exec: (command, cwd, { onData, signal, timeout, env }) =>
      new Promise((resolve, reject) => {
        if (signal?.aborted) {
          reject(new Error('aborted'))
          return
        }
        const { program, sweeps } = start(command)
        const [file = '/bin/bash', ...args] = program
        const child = spawn(file, args, {
          cwd,
          env,
          detached: true, // a group of its own
          stdio: ['ignore', 'pipe', 'pipe', sweeps ? 'pipe' : 'ignore'],
        })
        const pipe = child.stdio[3] as Socket | null
        let told = ''
        pipe?.on('error', () => {})
        pipe?.on('data', (data: Buffer) => {
          told += data.toString('utf8')
        })
        let failure: Error | null = null
        let last: ReturnType<typeof setTimeout> | undefined
        let sweeping: ReturnType<typeof setTimeout> | undefined
        const endGroup = () => {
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
          if (failure) return
          failure = new Error(reason)
          if (sweeps) {
            pipe?.destroy()
            sweeping = setTimeout(endGroup, SWEEP_MS)
          } else endGroup()
        }
        const onAbort = () => fail('aborted')
        const timer = timeout ? setTimeout(() => fail(`timeout:${timeout}`), timeout * 1000) : null
        signal?.addEventListener('abort', onAbort, { once: true })

        const finish = () => {
          clearTimeout(last)
          clearTimeout(sweeping)
          if (timer) clearTimeout(timer)
          signal?.removeEventListener('abort', onAbort)
          for (const stream of [child.stdout, child.stderr, pipe]) stream?.destroy()
          if (failure) reject(failure)
          else {
            const { exitCode, signalCode } = child
            const ended = exitCode ?? 128 + (signalCode ? constants.signals[signalCode] : 0)
            resolve({ exitCode: /^\d+\n$/.test(told) ? Number(told) : ended })
          }
        }
        for (const stream of [child.stdout, child.stderr]) {
          stream?.on('data', onData)
        }
        child.on('error', (error) => {
          failure ??= error
          finish()
        })
        child.on('exit', () => {
          endGroup()
          last = setTimeout(finish, LAST_OUTPUT_MS)
        })
        child.on('close', finish)
      }),
  }
}
