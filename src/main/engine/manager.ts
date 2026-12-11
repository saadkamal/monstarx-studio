/**
 * Runs the engine: one Python process that holds one model and serves an
 * OpenAI-compatible API on this computer only.
 *
 * A model lives and dies with its process. Unloading ends the process, which
 * hands all of its memory back to the system at once; nothing is left to a
 * garbage collector.
 */

import { type ChildProcess, spawn } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { t } from '@shared/i18n'
import { templateArguments, thinkingBudget } from '@shared/reasoning'
import type {
  AppError,
  EngineState,
  EnvironmentState,
  GenerationParams,
  InstallStep,
  LoadTarget,
  LocalApi,
} from '@shared/types'
import { explainCrash, explainLoadFailure } from './diagnose'
import type { EngineRuntime } from './environment'
import { isEngineEventLine, parseEngineEvent } from './events'
import { createLineSplitter, LogBuffer } from './lines'
import { choosePort, LOCAL_HOST } from './ports'

export interface EngineManagerOptions {
  /** Path of `mlx_server.py`. */
  serverScript: string
  preferredPort: () => number
  onState: (state: EngineState) => void
  /** The memory the engine process takes, as it changes; null once no engine runs here. */
  onMemory?: (bytes: number | null) => void
}

/** The engine a model runs on: an `EngineEnvironment`, or a stand-in in tests. */
export interface EngineSource {
  getRuntime(): EngineRuntime | null
  getState(): EnvironmentState
  /** Set for an engine that is installed the first time a model needs it. */
  readonly installOnDemand: boolean
  install(onState?: (state: EnvironmentState) => void): Promise<void>
}

type ReadyState = Extract<EngineState, { phase: 'ready' }>

const LOG_LINES_KEPT = 500
/** How long a process gets to exit after being asked, before it is killed. */
const STOP_GRACE_MS = 3000
const HEALTH_CHECKS = 100
const HEALTH_CHECK_INTERVAL_MS = 100

export class EngineManager {
  private state: EngineState = { phase: 'idle' }
  /** The process behind the current state. A process that is not this one is ignored. */
  private child: ChildProcess | null = null
  /** Counts loads and unloads, so a load that waited for an engine install knows when it was replaced. */
  private attempt = 0
  private readonly log = new LogBuffer(LOG_LINES_KEPT)
  private memory: number | null = null

  constructor(private readonly options: EngineManagerOptions) {}

  getState(): EngineState {
    return this.state
  }

  /** The memory the engine process takes now, as it last reported; null when none runs. */
  getMemory(): number | null {
    return this.memory
  }

  getLog(): string[] {
    return this.log.tail()
  }

  /**
   * Starts loading a model on `source`, replacing any model already loaded.
   * An engine that installs on demand is installed first. Progress and the
   * outcome arrive through `onState`.
   */
  async load(target: LoadTarget, params: GenerationParams, source: EngineSource): Promise<void> {
    const attempt = ++this.attempt
    await this.stopProcess()
    if (attempt !== this.attempt) return
    this.log.clear()
    const startedAt = Date.now()

    let runtime = source.getRuntime()
    if (!runtime && source.installOnDemand) {
      const report = (setup: { step: InstallStep; detail: string | null }) => {
        if (attempt === this.attempt) this.setState({ phase: 'loading', target, startedAt, setup })
      }
      report({ step: 'tools', detail: null })
      await source.install((state) => {
        if (state.phase === 'installing') report({ step: state.step, detail: state.detail })
      })
      if (attempt !== this.attempt) return // unloaded or replaced while the engine installed
      runtime = source.getRuntime()
      const state = source.getState()
      if (!runtime && state.phase === 'failed') {
        this.fail(target, state.error)
        return
      }
    }
    if (!runtime) {
      this.fail(target, {
        message: t('engine.error.notSetUp.message'),
        hint: t('engine.error.notSetUp.hint'),
      })
      return
    }

    this.setState({ phase: 'loading', target, startedAt, setup: null })
    let api: LocalApi
    try {
      const { port, isFallback } = await choosePort(this.options.preferredPort())
      api = {
        baseUrl: `http://${LOCAL_HOST}:${port}/v1`,
        modelId: target.adapter ? `${target.model.name}+${target.adapter.name}` : target.model.name,
        port,
        usingFallbackPort: isFallback,
      }
    } catch {
      // Choosing a port fails for one reason only: none at all could be opened.
      this.fail(target, { message: t('engine.error.noFreePort') })
      return
    }
    if (attempt !== this.attempt) return

    const args = serverArguments(this.options.serverScript, target, params, api)
    this.log.push(`$ ${runtime.pythonPath} ${args.join(' ')}`)
    const child = spawn(runtime.pythonPath, args, {
      // The engine exits when stdin closes, so it cannot outlive the app.
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
    })
    this.child = child

    let engineError: string | null = null
    const onLine = (line: string) => {
      if (this.child !== child) return
      const event = parseEngineEvent(line)
      if (!event) {
        if (!isEngineEventLine(line)) this.log.push(line)
        return
      }
      if (event.event === 'loaded') {
        void this.becomeReady(child, target, api, {
          loadSeconds: event.seconds,
          memoryBytes: event.memoryBytes,
          contextBytesPerToken: event.contextBytesPerToken,
          acceptsImages: event.acceptsImages,
        })
      } else if (event.event === 'load_failed') {
        engineError = event.error
      } else if (event.event === 'port_in_use') {
        // Not translated: diagnose.ts recognises this line, and it is shown only as a detail.
        engineError = `Port ${api.port} was taken by another app while the engine started.`
      } else if (event.event === 'memory') {
        this.setMemory(event.bytes)
      }
    }
    const stdout = createLineSplitter(onLine)
    const stderr = createLineSplitter(onLine)
    child.stdout?.setEncoding('utf8').on('data', (chunk: string) => stdout.push(chunk))
    child.stderr?.setEncoding('utf8').on('data', (chunk: string) => stderr.push(chunk))

    const onGone = (reason: string | null) => {
      stdout.flush()
      stderr.flush()
      if (this.child !== child) return // stopped on purpose, or already replaced
      this.child = null
      const wasReady = this.state.phase === 'ready'
      this.fail(
        target,
        wasReady
          ? explainCrash(this.log.tail())
          : explainLoadFailure(reason ?? engineError, this.log.tail()),
      )
    }
    child.once('error', (error) => onGone(`Python could not be started: ${error.message}`))
    child.once('exit', () => onGone(null))
  }

  /**
   * Uses a model another computer serves. Nothing runs here: a model loaded
   * here is unloaded first, and the other computer's is ready at once.
   */
  async connect(target: LoadTarget, api: LocalApi, acceptsImages: boolean): Promise<void> {
    this.attempt += 1
    await this.stopProcess()
    this.log.clear()
    this.setState({
      phase: 'ready',
      target,
      api,
      loadSeconds: 0,
      memoryBytes: null,
      contextBytesPerToken: null,
      acceptsImages,
    })
  }

  /** Ends the engine process and frees the model's memory, or cancels a load. */
  async unload(): Promise<void> {
    this.attempt += 1
    await this.stopProcess()
    this.setState({ phase: 'idle' })
  }

  /** Ends the engine at once. For app shutdown, where nothing can be awaited. */
  dispose(): void {
    this.attempt += 1
    const child = this.child
    this.child = null
    child?.kill('SIGKILL')
  }

  private async becomeReady(
    child: ChildProcess,
    target: LoadTarget,
    api: LocalApi,
    measured: Pick<
      ReadyState,
      'loadSeconds' | 'memoryBytes' | 'contextBytesPerToken' | 'acceptsImages'
    >,
  ): Promise<void> {
    // The engine loads the model and opens its port on separate threads.
    const healthy = await waitForHealth(api, () => this.child === child)
    if (this.child !== child) return
    if (!healthy) {
      this.child = null
      child.kill('SIGKILL')
      this.fail(target, {
        message: t('engine.error.notAnswering.message'),
        hint: t('engine.error.notAnswering.hint'),
        details: this.log.tail(40).join('\n'),
      })
      return
    }
    this.setState({ phase: 'ready', target, api, ...measured })
  }

  private async stopProcess(): Promise<void> {
    const child = this.child
    if (!child) return
    this.child = null // its exit is expected and must not be reported as a failure
    await terminate(child)
  }

  private fail(target: LoadTarget, error: AppError): void {
    this.setState({ phase: 'failed', target, error })
  }

  private setState(state: EngineState): void {
    this.state = state
    // Only a model running here takes memory here.
    if (state.phase !== 'ready' || state.target.model.remote) this.setMemory(null)
    this.options.onState(state)
  }

  private setMemory(bytes: number | null): void {
    if (bytes === this.memory) return
    this.memory = bytes
    this.options.onMemory?.(bytes)
  }
}

export function serverArguments(
  serverScript: string,
  target: LoadTarget,
  params: GenerationParams,
  api: LocalApi,
): string[] {
  const templateArgs = templateArguments(target.model.capabilities.reasoning, params.reasoning)
  const args = [
    // -I ignores the user's Python settings, -u streams output as it is printed,
    // and faulthandler prints a traceback if the engine crashes natively.
    '-I',
    '-u',
    '-X',
    'faulthandler',
    serverScript,
    '--model',
    target.model.path,
    '--host',
    LOCAL_HOST,
    '--port',
    String(api.port),
    '--model-id',
    api.modelId,
    '--watch-parent',
    // Defaults for other apps that call the API without their own settings.
    '--context-length',
    String(params.contextLength),
    '--max-tokens',
    String(params.replyLength),
    '--thinking-budget',
    String(thinkingBudget(target.model.capabilities.reasoning, params)),
    '--temp',
    String(params.temperature),
    '--top-p',
    String(params.topP),
    '--chat-template-args',
    JSON.stringify(templateArgs),
  ]
  if (target.adapter) args.push('--adapter-path', target.adapter.path)
  return args
}

async function waitForHealth(api: LocalApi, stillWanted: () => boolean): Promise<boolean> {
  const url = `http://${LOCAL_HOST}:${api.port}/health`
  for (let attempt = 0; attempt < HEALTH_CHECKS && stillWanted(); attempt += 1) {
    try {
      if ((await fetch(url)).ok) return true
    } catch {
      // The port is not open yet.
    }
    await sleep(HEALTH_CHECK_INTERVAL_MS)
  }
  return false
}

async function terminate(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) return
  const exited = new Promise<void>((resolve) => child.once('exit', () => resolve()))
  child.kill()
  const killTimer = setTimeout(() => child.kill('SIGKILL'), STOP_GRACE_MS)
  await exited
  clearTimeout(killTimer)
}
