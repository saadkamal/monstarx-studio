/**
 * The Python environment that engines run in.
 *
 * By default the app manages its own: uv downloads Python and installs the
 * pinned engine into the app's data folder, so nothing has to be installed
 * first and nothing outside that folder is touched. Developers can point the
 * app at an existing interpreter instead.
 */

import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import type { AppError, EnvironmentState, InstallStep } from '@shared/types'
import { asNumber, asRecord, pathExists, readJsonFile, writeJsonFile } from '../files'
import type { Host } from '../models/inspect'
import type { EngineSpec } from './catalog'
import { type EngineProbe, probeEngine } from './probe'
import { CommandError, run } from './run'
import { ensureUv } from './uv'

export interface EngineRuntime {
  pythonPath: string
  source: 'managed' | 'custom'
  probe: EngineProbe
}

export interface EnvironmentOptions {
  /** Folder that holds tools, Python and the engine environments. */
  rootDir: string
  probeScript: string
  spec: EngineSpec
  /** The interpreter chosen in Settings, or null to use the managed environment. */
  customPython: () => string | null
  onState: (state: EnvironmentState) => void
}

// biome-ignore lint/suspicious/noControlCharactersInRegex: matches terminal colour codes
const ANSI_CODES = /\u001b\[[0-9;]*[A-Za-z]/g

export class EngineEnvironment {
  private state: EnvironmentState = { phase: 'missing' }
  private runtime: EngineRuntime | null = null
  private installing = false

  constructor(private readonly options: EnvironmentOptions) {}

  getState(): EnvironmentState {
    return this.state
  }

  getRuntime(): EngineRuntime | null {
    return this.runtime
  }

  /** What model inspection needs to know about this computer. */
  host(): Host {
    const probe = this.runtime?.probe
    return {
      memoryLimitBytes: probe?.memoryLimitBytes ?? null,
      supportedArchitectures: probe ? new Set(probe.modelTypes) : null,
    }
  }

  /** Finds a usable environment. Called at startup and when Settings change. */
  async detect(): Promise<void> {
    if (this.installing) return
    this.runtime = null
    const custom = this.options.customPython()
    if (custom) {
      await this.adoptCustom(custom)
      return
    }
    const probe = readProbe(await readJsonFile(this.markerFile))
    if (probe && (await pathExists(this.managedPython))) {
      this.setReady({ pythonPath: this.managedPython, source: 'managed', probe })
    } else {
      this.setState({ phase: 'missing' })
    }
  }

  /** Installs the managed environment from scratch. */
  async install(): Promise<void> {
    if (this.installing) return
    this.installing = true
    this.runtime = null
    const { rootDir, spec } = this.options
    const env = {
      ...process.env,
      UV_PYTHON_INSTALL_DIR: join(rootDir, 'python'),
      UV_CACHE_DIR: join(rootDir, 'cache'),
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
        ['pip', 'install', '--no-config', '--python', this.managedPython, spec.requirement],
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
          'The engine could not be installed.',
          'Check your internet connection, then try again.',
          error,
        ),
      })
    } finally {
      this.installing = false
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
          'The Python environment you chose cannot run MLX models.',
          'Install mlx-lm into it, or switch back to the built-in engine in Settings.',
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

  private setReady(runtime: EngineRuntime): void {
    this.runtime = runtime
    this.setState({
      phase: 'ready',
      source: runtime.source,
      pythonPath: runtime.pythonPath,
      pythonVersion: runtime.probe.pythonVersion,
      engineVersion: `mlx-lm ${runtime.probe.mlxLmVersion}`,
    })
  }

  private setState(state: EnvironmentState): void {
    this.state = state
    this.options.onState(state)
  }
}

function readProbe(value: unknown): EngineProbe | null {
  const record = asRecord(value)
  if (typeof record.mlxLmVersion !== 'string' || !Array.isArray(record.modelTypes)) return null
  return {
    pythonVersion: String(record.pythonVersion ?? ''),
    mlxLmVersion: record.mlxLmVersion,
    modelTypes: record.modelTypes.filter((type): type is string => typeof type === 'string'),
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
