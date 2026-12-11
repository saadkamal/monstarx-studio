/**
 * The engine this computer runs models with, behind one interface for the
 * rest of the app: MLX on a Mac with Apple silicon (engines.ts), llama.cpp
 * on Windows (llama/environment.ts).
 */

import type { EngineKind, EnvironmentState, ModelInfo } from '@shared/types'
import type { Host } from '../models/inspect'
import { LlamaEnvironment, type LlamaEnvironmentOptions } from './llama/environment'
import type { EngineSource } from './manager'

/** The engine the setup screen installs and Settings describe. */
export interface MainEngine extends EngineSource {
  detect(): Promise<void>
  install(onState?: (state: EnvironmentState) => void): Promise<void>
}

export interface ModelEngines {
  readonly kind: EngineKind
  readonly main: MainEngine
  /** Finds what is installed. Called at start-up and when Settings change. */
  detect(): Promise<void>
  /** What model inspection needs to know about this computer and its engines. */
  host(): Host
  /** The engine that runs a model. */
  forModel(model: ModelInfo): EngineSource
}

/**
 * MLX needs a Mac with Apple silicon; llama.cpp builds exist for Windows on
 * Intel and AMD processors and on ARM. `override` picks the engine for
 * development, such as llama.cpp on a Mac.
 */
export function engineKindFor(
  platform: string,
  arch: string,
  override?: string,
): EngineKind | null {
  if (override === 'mlx' || override === 'llama') return override
  if (platform === 'darwin' && arch === 'arm64') return 'mlx'
  if (platform === 'win32' && (arch === 'x64' || arch === 'arm64')) return 'llama'
  return null
}

/** llama.cpp, which runs every GGUF model itself. */
export class LlamaEngines implements ModelEngines {
  readonly kind = 'llama' as const
  readonly main: LlamaEnvironment

  constructor(options: LlamaEnvironmentOptions) {
    this.main = new LlamaEnvironment(options)
  }

  detect(): Promise<void> {
    return this.main.detect()
  }

  host(): Host {
    return this.main.host()
  }

  forModel(): EngineSource {
    return this.main
  }
}
