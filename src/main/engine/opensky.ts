/** Optional local servers for Opensky. Neither is a chat model on Studio's
 * OpenAI-compatible endpoint. They have independent lifetimes and ports. */
import { type ChildProcess, spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { createServer } from 'node:net'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'

import type { Companion, CompanionState } from '@shared/ipc'

const host = '127.0.0.1'
export function companionPlan(name: Companion, home = homedir(), saver = false) {
  if (name !== 'minicpm' && name !== 'whisper') throw Error('Unknown local service.')
  const mini = name === 'minicpm'
  const cwd = join(home, '.monstarx-studio', 'opensky', `${name}-v1`)
  const port = mini ? 9060 : 8178
  const bin =
    (mini ? 'llama-omni-server' : 'whisper-server') + (process.platform === 'win32' ? '.exe' : '')
  const model = join(cwd, 'models', mini ? 'MiniCPM-o-4_5-Q4_K_M.gguf' : 'ggml-base.en.bin')
  const saving = mini && saver
  return {
    saving,
    cwd,
    port,
    model,
    file: join(cwd, bin),
    args: [
      '--host',
      host,
      '--port',
      String(port),
      '-m',
      model,
      ...(mini
        ? [
            '-ngl',
            '99',
            '--ctx-size',
            saving ? '4096' : '8192',
            '--temp',
            '0.1',
            '--repeat-penalty',
            '1.05',
            ...(saving ? ['-ctk', 'q8_0', '-ctv', 'q8_0', '-fa', 'on'] : []),
          ]
        : ['-nt', '-t', '4']),
    ],
  }
}
function available(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = createServer()
    socket.once('error', () => resolve(false))
    socket.listen(port, host, () => socket.close(() => resolve(true)))
  })
}
export class LocalCompanion {
  readonly plan: ReturnType<typeof companionPlan>
  private state: CompanionState = 'idle'
  private child?: ChildProcess
  private version = 0
  private saving = false
  private readonly name: Companion
  private readonly home?: string
  info() {
    return { state: this.status(), saving: this.saving }
  }
  constructor(name: Companion, home?: string) {
    this.name = name
    this.home = home
    this.plan = companionPlan(name, home)
  }
  status(): CompanionState {
    const { file, model } = this.plan
    return this.state === 'idle' && (!existsSync(file) || !existsSync(model))
      ? 'missing'
      : this.state
  }
  async start(saver = false): Promise<CompanionState> {
    const { port, cwd, file, args, saving } = companionPlan(this.name, this.home, saver)
    if (this.child || this.state === 'starting' || this.status() === 'missing') return this.status()
    this.saving = saving
    const token = ++this.version
    this.state = 'starting'
    const free = await available(port)
    if (token !== this.version) return this.status()
    if (!free) {
      this.state = 'busy'
      return this.state
    }
    try {
      const temp = mkdtempSync(join(tmpdir(), 'mxs-opensky-'))
      const clean = () => {
        try {
          rmSync(temp, { recursive: true, force: true, maxRetries: 2 })
        } catch {
          console.warn('Could not remove temporary media for the local Opensky service.')
        }
      }
      let child: ChildProcess
      try {
        const env: NodeJS.ProcessEnv = { TMPDIR: temp, TEMP: temp, TMP: temp }
        for (const key of ['HOME', 'PATH', 'SystemRoot', 'USERPROFILE', 'LOCALAPPDATA', 'LANG']) {
          if (process.env[key]) env[key] = process.env[key]
        }
        if (saving) env.MXS_RELEASE_ON_CLOSE = '1'
        child = spawn(file, args, { cwd, stdio: 'ignore', windowsHide: true, env })
      } catch (e) {
        clean()
        throw e
      }
      this.child = child
      const ended = () => {
        if (this.child === child) {
          this.child = undefined
          this.state = 'failed'
        }
      }
      child.once('error', ended)
      child.once('close', () => {
        ended()
        clean()
      })
      const until = Date.now() + 30000
      while (Date.now() < until) {
        await wait(150)
        if (token !== this.version || this.child !== child) return this.status()
        try {
          const res = await fetch(`http://${host}:${port}/health`, {
            redirect: 'error',
            signal: AbortSignal.timeout(1200),
          })
          const data = (await res.json()) as {
            status?: string
            engine?: string
            opensky_local?: boolean
          }
          if (token !== this.version || this.child !== child) return this.status()
          if (
            res.ok &&
            data.status === 'ok' &&
            (port !== 9060 || (data.engine === 'comni' && data.opensky_local === true))
          ) {
            this.state = 'ready'
            return this.state
          }
        } catch {
          /* Waiting for startup. */
        }
      }
    } catch {
      /* Return a localizable status without leaking paths into the UI. */
    }
    if (token === this.version) {
      this.stop()
      this.state = 'failed'
    }
    return this.status()
  }
  stop(): CompanionState {
    this.version++
    const child = this.child
    this.child = undefined
    this.state = 'idle'
    this.saving = false
    child?.kill('SIGTERM')
    return this.status()
  }
}
