/**
 * The Python environment that engines run in.
 *
 * By default the app manages its own: uv downloads Python and installs the
 * pinned engine into the app's data folder, so nothing has to be installed
 * first and nothing outside that folder is touched. Developers can point the
 * app at an existing interpreter instead.
 *
 * A Mac App Store copy may not download programs, so it ships the main engine
 * inside the app (scripts/bundle-mlx.mjs). Setup then only checks it.
 */

import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { t } from '@shared/i18n'
import type { AppError, EnvironmentState, InstallStep, ModelFormat } from '@shared/types'
import { asNumber, asRecord, pathExists, readJsonFile, writeJsonFile } from '../files'
import type { Host } from '../models/inspect'
import type { EngineSpec } from './catalog'
import { type EngineLauncher, MlxLauncher } from './launch'
import { type EngineProbe, PROBE_VERSION, probeEngine } from './probe'
import { CommandError, run } from './run'
import { ensureUv } from './uv'

export interface EngineRuntime {
  pythonPath: string
  source: 'managed' | 'bundled' | 'custom'
  probe: EngineProbe
}

export interface EnvironmentOptions {
  /** Folder that holds tools, Python and the engine environments. */
  rootDir: string
  probeScript: string
  /** Path of `mlx_server.py`. */
  serverScript: string
  spec: EngineSpec
  /** The interpreter chosen in Settings, or null to use the managed environment. */
  customPython: () => string | null
  onState: (state: EnvironmentState) => void
  /**
   * Installed by the engine manager when a model that needs it first loads,
   * rather than from the setup screen.
   */
  installOnDemand?: boolean
  /** The Python with this engine that ships inside the app, in a Mac App Store copy. */
  bundledPython?: string | null
}

const MLX_FORMATS: ReadonlySet<ModelFormat> = new Set(['mlx'])

// biome-ignore lint/suspicious/noControlCharactersInRegex: matches terminal colour codes
const ANSI_CODES = /\u001b\[[0-9;]*[A-Za-z]/g

export class EngineEnvironment {
  private state: EnvironmentState = { phase: 'missing' }
  private runtime: EngineRuntime | null = null
  private installing: Promise<void> | null = null
  private installListener: ((state: EnvironmentState) => void) | null = null

  constructor(private readonly options: EnvironmentOptions) {}

  get spec(): EngineSpec {
    return this.options.spec
  }

  get installOnDemand(): boolean {
    return this.options.installOnDemand ?? false
  }

  getState(): EnvironmentState {
    return this.state
  }

  getRuntime(): EngineRuntime | null {
    return this.runtime
  }

  /** What starts `mlx_server.py` in this environment, or null while it is not installed. */
  launcher(): EngineLauncher | null {
    return this.runtime
      ? new MlxLauncher(
          this.runtime.pythonPath,
          this.options.serverScript,
          join(this.options.rootDir, 'memory-saver'),
        )
      : null
  }

  /** What model inspection needs to know about this computer. */
  host(): Host {
    const probe = this.runtime?.probe
    return {
      formats: MLX_FORMATS,
      memorySaverArchitectures: new Set(probe?.memorySaver ? probe.modelTypes : []),
      memoryLimitBytes: probe?.memoryLimitBytes ?? null,
      supportedArchitectures: probe ? new Set(probe.modelTypes) : null,
      imageArchitectures: probe ? new Set(probe.imageModelTypes) : null,
    }
  }

  /** Finds a usable environment. Called at startup and when Settings change. */
  async detect(): Promise<void> {
    if (this.installing) return
    this.runtime = null
    const bundled = this.options.bundledPython
    if (bundled) {
      // Checked before, at this engine version: ready at once.
      const marker = asRecord(await readJsonFile(this.bundledMarker))
      const probe = readProbe(marker.probe)
      if (
        probe &&
        probe.version === PROBE_VERSION &&
        marker.id === this.options.spec.id &&
        marker.pythonPath === bundled
      ) {
        this.setReady({ pythonPath: bundled, source: 'bundled', probe })
      } else {
        await this.install()
      }
      return
    }
    const custom = this.options.customPython()
    if (custom) {
      await this.adoptCustom(custom)
      return
    }
    const marker = await readJsonFile(this.markerFile)
    const probe = readProbe(marker)
    if (probe && (await pathExists(this.managedPython))) {
      // A check saved by an app version that asked for less is run again, once.
      const current = probe.version === PROBE_VERSION ? probe : await this.probeAgain(probe)
      this.setReady({ pythonPath: this.managedPython, source: 'managed', probe: current })
    } else {
      this.setState({ phase: 'missing' })
    }
  }

  /**
   * Installs the managed environment from scratch. A second call while one
   * runs waits for it; `onState` also sees the steps of the install it joins.
   */
  install(onState?: (state: EnvironmentState) => void): Promise<void> {
    if (onState) this.installListener = onState
    this.installing ??= this.runInstall().finally(() => {
      this.installing = null
      this.installListener = null
    })
    return this.installing
  }

  private async runInstall(): Promise<void> {
    this.runtime = null
    if (this.options.bundledPython) {
      await this.checkBundled(this.options.bundledPython)
      return
    }
    const { rootDir, spec } = this.options
    const env = {
      ...process.env,
      UV_PYTHON_INSTALL_DIR: join(rootDir, 'python'),
      // One cache per engine: it is deleted afterwards, and two engines can install at once.
      UV_CACHE_DIR: join(rootDir, 'cache', spec.id),
    }
    const report = (step: InstallStep) => (line: string) =>
      this.setState({ phase: 'installing', step, detail: tidy(line) })

    try {
      this.setState({ phase: 'installing', step: 'tools', detail: null })
      let shownPercent = -1
      const uv = await ensureUv(join(rootDir, 'tools'), (fraction) => {
        const percent = Math.floor(fraction * 100)
        if (percent === shownPercent) return
        shownPercent = percent
        this.setState({ phase: 'installing', step: 'tools', detail: `${percent}%` })
      })

      this.setState({ phase: 'installing', step: 'python', detail: null })
      await rm(this.environmentDir, { recursive: true, force: true })
      await run(
        uv,
        [
          'venv',
          '--no-config',
          '--python',
          spec.python,
          '--python-preference',
          'only-managed',
          this.environmentDir,
        ],
        { env, onLine: report('python') },
      )

      this.setState({ phase: 'installing', step: 'engine', detail: null })
      await run(
        uv,
        [
          'pip',
          'install',
          '--no-config',
          '--python',
          this.managedPython,
          spec.requirement,
          ...spec.additionalRequirements,
        ],
        { env: { ...env, ...spec.buildEnv }, onLine: report('engine') },
      )

      this.setState({ phase: 'installing', step: 'verify', detail: null })
      const probe = await probeEngine(this.managedPython, this.options.probeScript)
      // The marker is written last: an interrupted install leaves none and is redone.
      await writeJsonFile(this.markerFile, probe)
      await rm(env.UV_CACHE_DIR, { recursive: true, force: true })
      this.setReady({ pythonPath: this.managedPython, source: 'managed', probe })
    } catch (error) {
      this.setState({
        phase: 'failed',
        error: describeFailure(
          t('environment.error.installFailed.message'),
          t('environment.error.installFailed.hint'),
          error,
        ),
      })
    }
  }

  /** Checks the engine that ships inside the app, and saves the answer for the next start. */
  private async checkBundled(pythonPath: string): Promise<void> {
    this.setState({ phase: 'installing', step: 'verify', detail: null })
    try {
      const probe = await probeEngine(pythonPath, this.options.probeScript)
      await writeJsonFile(this.bundledMarker, { id: this.options.spec.id, pythonPath, probe })
      this.setReady({ pythonPath, source: 'bundled', probe })
    } catch (error) {
      this.setState({
        phase: 'failed',
        error: describeFailure(
          t('environment.error.installFailed.message'),
          t('environment.error.installFailed.hint'),
          error,
        ),
      })
    }
  }

  /** Checks the installed engine again and saves the answer; keeps the old one if that fails. */
  private async probeAgain(saved: EngineProbe): Promise<EngineProbe> {
    try {
      const probe = await probeEngine(this.managedPython, this.options.probeScript)
      await writeJsonFile(this.markerFile, probe)
      return probe
    } catch {
      return saved
    }
  }

  private async adoptCustom(pythonPath: string): Promise<void> {
    try {
      const probe = await probeEngine(pythonPath, this.options.probeScript)
      this.setReady({ pythonPath, source: 'custom', probe })
    } catch (error) {
      this.setState({
        phase: 'failed',
        error: describeFailure(
          t('environment.error.customPython.message'),
          t('environment.error.customPython.hint'),
          error,
        ),
      })
    }
  }

  private get environmentDir(): string {
    return join(this.options.rootDir, 'environments', this.options.spec.id)
  }

  private get managedPython(): string {
    return process.platform === 'win32'
      ? join(this.environmentDir, 'Scripts', 'python.exe')
      : join(this.environmentDir, 'bin', 'python')
  }

  private get markerFile(): string {
    return join(this.environmentDir, 'installed.json')
  }

  /** The saved check of the engine that ships inside the app. */
  private get bundledMarker(): string {
    return join(this.options.rootDir, 'bundled.json')
  }

  private setReady(runtime: EngineRuntime): void {
    this.runtime = runtime
    this.setState({
      phase: 'ready',
      engine: 'mlx',
      source: runtime.source,
      pythonPath: runtime.pythonPath,
      pythonVersion: runtime.probe.pythonVersion,
      engineVersion: `mlx-lm ${runtime.probe.mlxLmVersion}`,
    })
  }

  private setState(state: EnvironmentState): void {
    this.state = state
    this.options.onState(state)
    this.installListener?.(state)
  }
}

function readProbe(value: unknown): EngineProbe | null {
  const record = asRecord(value)
  if (typeof record.mlxLmVersion !== 'string' || !Array.isArray(record.modelTypes)) return null
  const strings = (list: unknown) =>
    Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : []
  return {
    pythonVersion: String(record.pythonVersion ?? ''),
    mlxLmVersion: record.mlxLmVersion,
    modelTypes: strings(record.modelTypes),
    memorySaver: record.memorySaver === true,
    version: asNumber(record.version) ?? 1,
    imageModelTypes: strings(record.imageModelTypes),
    memoryLimitBytes: asNumber(record.memoryLimitBytes),
  }
}

function describeFailure(message: string, hint: string, error: unknown): AppError {
  const text = error instanceof Error ? error.message : String(error)
  const details =
    error instanceof CommandError && error.output ? `${text}\n\n${error.output}` : text
  return { message, hint, details }
}

function tidy(line: string): string {
  return line.replace(ANSI_CODES, '').trim()
}
