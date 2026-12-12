/**
 * Runs the engine: one process that holds one model and serves an
 * OpenAI-compatible API on this computer only. A launcher (launch.ts) starts
 * the kind of engine this computer uses; the lifecycle is the same for all.
 *
 * A model lives and dies with its process. Unloading ends the process, which
 * hands all of its memory back to the system at once; nothing is left to a
 * garbage collector.
 */

import { setTimeout as sleep } from 'node:timers/promises'
import { t } from '@shared/i18n'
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
import type { EngineEvent } from './events'
import type { EngineLauncher, EngineProcess } from './launch'
import { LogBuffer } from './lines'
import { choosePort, LOCAL_HOST } from './ports'

export interface EngineManagerOptions {
  preferredPort: () => number
  onState: (state: EngineState) => void
  /** The memory the engine process takes, as it changes; null once no engine runs here. */
  onMemory?: (bytes: number | null) => void
}

/** The engine a model runs on: an installed engine, or a stand-in in tests. */
export interface EngineSource {
  /** What starts the engine, or null while it is not installed. */
  launcher(): EngineLauncher | null
  getState(): EnvironmentState
  /** Set for an engine that is installed the first time a model needs it. */
  readonly installOnDemand: boolean
  install(onState?: (state: EnvironmentState) => void): Promise<void>
}

type ReadyState = Extract<EngineState, { phase: 'ready' }>

const LOG_LINES_KEPT = 500
const HEALTH_CHECKS = 100
const HEALTH_CHECK_INTERVAL_MS = 100

export class EngineManager {
  private state: EngineState = { phase: 'idle' }
  /** The process behind the current state. A process that is not this one is ignored. */
  private process: EngineProcess | null = null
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

    let launcher = source.launcher()
    if (!launcher && source.installOnDemand) {
      const report = (setup: { step: InstallStep; detail: string | null }) => {
        if (attempt === this.attempt) this.setState({ phase: 'loading', target, startedAt, setup })
      }
      report({ step: 'tools', detail: null })
      await source.install((state) => {
        if (state.phase === 'installing') report({ step: state.step, detail: state.detail })
      })
      if (attempt !== this.attempt) return // unloaded or replaced while the engine installed
      launcher = source.launcher()
      const state = source.getState()
      if (!launcher && state.phase === 'failed') {
        this.fail(target, state.error)
        return
      }
    }
    if (!launcher) {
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

    let engineError: string | null = null
    // Output and events of a load that was replaced or unloaded are ignored.
    const current = () => attempt === this.attempt
    let launched: EngineProcess | null = null
    launched = launcher.launch({
      target,
      params,
      api,
      onLine: (line) => {
        if (current()) this.log.push(line)
      },
      onEvent: (event) => {
        if (!current() || !launched) return
        const error = this.onEvent(event, launched, target, api)
        if (error) engineError = error
      },
      onExit: (reason) => {
        if (!current() || this.process !== launched) return // stopped on purpose, or replaced
        this.process = null
        const wasReady = this.state.phase === 'ready'
        this.fail(
          target,
          wasReady
            ? explainCrash(this.log.tail())
            : explainLoadFailure(reason ?? engineError, this.log.tail()),
        )
      },
    })
    this.process = launched
  }

  /** Acts on what the engine reports; returns the error it gave, if any. */
  private onEvent(
    event: EngineEvent,
    process: EngineProcess,
    target: LoadTarget,
    api: LocalApi,
  ): string | null {
    switch (event.event) {
      case 'preparing':
        if (this.state.phase === 'loading')
          this.setState({ ...this.state, memorySaverStage: event.stage })
        return null
      case 'loaded':
        void this.becomeReady(process, target, api, {
          loadSeconds: event.seconds,
          memoryBytes: event.memoryBytes,
          contextBytesPerToken: event.contextBytesPerToken,
          acceptsImages: event.acceptsImages,
          contextSize: event.contextSize ?? null,
        })
        return null
      case 'load_failed':
        return event.error
      case 'port_in_use':
        // Not translated: diagnose.ts recognises this line, and it is shown only as a detail.
        return `Port ${api.port} was taken by another app while the engine started.`
      case 'memory':
        this.setMemory(event.bytes)
        return null
      default:
        return null
    }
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
      contextSize: null,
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
    const process = this.process
    this.process = null
    process?.kill()
  }

  private async becomeReady(
    process: EngineProcess,
    target: LoadTarget,
    api: LocalApi,
    measured: Pick<
      ReadyState,
      'loadSeconds' | 'memoryBytes' | 'contextBytesPerToken' | 'acceptsImages' | 'contextSize'
    >,
  ): Promise<void> {
    // The engine loads the model and opens its port on separate threads.
    const healthy = await waitForHealth(api, () => this.process === process)
    if (this.process !== process) return
    if (!healthy) {
      this.process = null
      process.kill()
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
    const process = this.process
    if (!process) return
    this.process = null // its exit is expected and must not be reported as a failure
    await process.stop()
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
