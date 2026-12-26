/** What is left of a command once it is over: nothing. It exists only on a Mac. */

import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { commandRunner, sandboxed, unsandboxed } from './command'
import { SANDBOX_EXEC, type SandboxOptions, sandboxProfile } from './sandbox'

let base: string
let options: SandboxOptions

beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'agent-command-')))
  const folder = (name: string) => {
    mkdirSync(join(base, name))
    return join(base, name)
  }
  options = {
    folder: folder('work'),
    temp: folder('temp'),
    cache: folder('cache'),
    output: folder('output'),
    home: folder('home'),
    systemTemp: realpathSync.native(tmpdir()),
  }
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

/** Leaves its group, its parent and its environment, and writes a file later. */
const ESCAPES = `/usr/bin/perl -MPOSIX -e '
  exit if fork; POSIX::setsid(); exit if fork; %ENV = ();
  open(F, ">started"); close F; sleep 2; open(F, ">late"); close F;'
while [ ! -e started ]; do sleep 0.05; done`

async function run(command: string, how: { signal?: AbortSignal; timeout?: number } = {}) {
  let output = ''
  const runner = commandRunner((text) =>
    sandboxed([SANDBOX_EXEC, '-p', sandboxProfile(options, 'folder')], text),
  )
  const { exitCode } = await runner.exec(command, options.folder, {
    onData: (data: Buffer) => {
      output += data.toString('utf8')
    },
    env: { PATH: process.env.PATH ?? '' },
    ...how,
  })
  return { exitCode, output }
}

describe.skipIf(process.platform !== 'darwin')('a command', () => {
  it('gives its output and exit code, whatever is in it', async () => {
    expect(await run(`echo "it's" '$1' "\${0}"; echo two >&2; exit 7`)).toEqual({
      exitCode: 7,
      output: "it's $1 /bin/bash\ntwo\n",
    })
    expect((await run('kill -TERM $$')).exitCode).toBe(143)
  })

  it('takes everything it started with it, and nothing else', async () => {
    const other = spawn('/bin/sleep', ['30'])
    expect((await run(`${ESCAPES}; echo done`)).output).toBe('done\n')
    await delay(2500)
    expect(existsSync(join(options.folder, 'started'))).toBe(true)
    expect(existsSync(join(options.folder, 'late'))).toBe(false)
    expect(other.exitCode ?? other.signalCode).toBeNull()
    other.kill()
  }, 15_000)

  it('does so too when it is stopped, or takes too long', async () => {
    const stop = new AbortController()
    setTimeout(() => stop.abort(), 700)
    await expect(run(`${ESCAPES}; sleep 20`, { signal: stop.signal })).rejects.toThrow('aborted')
    await expect(run('sleep 20', { timeout: 0.3 })).rejects.toThrow('timeout:0.3')
    await delay(2200)
    expect(existsSync(join(options.folder, 'late'))).toBe(false)
  }, 15_000)

  it('ends when the app is gone, however that came about', async () => {
    const app = spawn('/bin/sleep', ['30'])
    const { program } = sandboxed(
      [SANDBOX_EXEC, '-p', sandboxProfile(options, 'folder')],
      `${ESCAPES}; sleep 20`,
    )
    const [file = '', ...args] = program.with(-1, `${app.pid}`)
    const child = spawn(file, args, {
      cwd: options.folder,
      detached: true,
      stdio: ['ignore', 'ignore', 'ignore', 'pipe'],
    })
    await expect.poll(() => existsSync(join(options.folder, 'started'))).toBe(true)
    app.kill('SIGKILL')
    child.stdio[3]?.destroy()
    await expect.poll(() => child.exitCode ?? child.signalCode).not.toBeNull()
    await delay(2200)
    expect(existsSync(join(options.folder, 'late'))).toBe(false)
  }, 15_000)

  it('is swept up after only where the sandbox holds the signal', () => {
    // Without a sandbox it finds that it could reach the app, and must do nothing.
    const { program } = sandboxed([], 'echo ran')
    const [file = '', ...args] = program
    const sweeper = args[1] ?? ''
    expect(sweeper).toContain('kill -KILL -1')
    const harmless = args.with(1, sweeper.replace('kill -KILL -1', 'echo WOULD SWEEP'))
    const output = execFileSync(file, harmless, { stdio: ['ignore', 'pipe', 'pipe', 'ignore'] })
    expect(output.toString()).toBe('ran\n')
  })

  it('that has everything the user has is ended with its group', async () => {
    const runner = commandRunner(unsandboxed)
    await runner.exec('(sleep 1; echo > late) & echo hi', options.folder, {
      onData: () => {},
      env: { PATH: process.env.PATH ?? '' },
    })
    await delay(1300)
    expect(existsSync(join(options.folder, 'late'))).toBe(false)
  })
})
