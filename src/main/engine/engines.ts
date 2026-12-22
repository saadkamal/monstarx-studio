/**
 * The engines on this computer: the main one, which the setup screen installs
 * and which runs nearly every model, and the others in `EXTRA_ENGINES`, each
 * installed the first time a model that needs it loads.
 *
 * A Mac App Store copy ships the main engine inside the app and installs
 * nothing, so it has no others, and runs no Python but its own.
 */

import type { EnvironmentState, ModelInfo } from '@shared/types'
import type { Host } from '../models/inspect'
import { type EngineSpec, EXTRA_ENGINES, MAIN_ENGINE } from './catalog'
import { EngineEnvironment } from './environment'
import type { EngineSource } from './manager'
import type { ModelEngines } from './platform'

export interface EnginesOptions {
  /** Folder that holds tools, Python and the engine environments. */
  rootDir: string
  probeScript: string
  /** Path of `mlx_server.py`. */
  serverScript: string
  /** The interpreter chosen in Settings for the main engine, or null to manage it. */
  customPython: () => string | null
  onMainState: (state: EnvironmentState) => void
  extraEngines?: readonly EngineSpec[]
  /** The Python with the main engine that ships inside the app, in a Mac App Store copy. */
  bundledPython?: string | null
}

export class Engines implements ModelEngines {
  readonly kind = 'mlx' as const
  readonly main: EngineEnvironment
  readonly extras: readonly EngineEnvironment[]

  constructor(options: EnginesOptions) {
    const { rootDir, probeScript, serverScript, bundledPython } = options
    this.main = new EngineEnvironment({
      rootDir,
      probeScript,
      serverScript,
      spec: MAIN_ENGINE,
      customPython: bundledPython ? () => null : options.customPython,
      onState: options.onMainState,
      bundledPython,
    })
    this.extras = (bundledPython ? [] : (options.extraEngines ?? EXTRA_ENGINES)).map(
      (spec) =>
        new EngineEnvironment({
          rootDir,
          probeScript,
          serverScript,
          spec,
          customPython: () => null,
          onState: () => {},
          installOnDemand: true,
        }),
    )
  }

  /** Finds what is installed. Called at startup and when Settings change. */
  async detect(): Promise<void> {
    await Promise.all([this.main.detect(), ...this.extras.map((extra) => extra.detect())])
  }

  /** What model inspection needs to know: memory, and which architectures can run. */
  host(): Host {
    const main = this.main.host()
    if (!main.supportedArchitectures) return main
    const supported = new Set(main.supportedArchitectures)
    const installable = new Set<string>()
    const images = new Set(main.imageArchitectures)
    const saver = new Set(main.memorySaverArchitectures)
    for (const extra of this.extras) {
      const ready = extra.getRuntime() !== null
      const extraImages = extra.host().imageArchitectures
      // Before it is installed, expect what the main engine does: both pin the same MLX.
      const saves = extra.getRuntime()?.probe.memorySaver ?? saver.size > 0
      for (const architecture of extra.spec.architectures) {
        if (supported.has(architecture)) continue
        ;(ready ? supported : installable).add(architecture)
        if (extraImages?.has(architecture)) images.add(architecture)
        if (saves) saver.add(architecture)
      }
    }
    // An architecture an installed engine runs is never also waiting for one.
    for (const architecture of supported) installable.delete(architecture)
    return {
      ...main,
      supportedArchitectures: supported,
      installableArchitectures: installable,
      imageArchitectures: images,
      memorySaverArchitectures: saver,
    }
  }

  forModel(model: ModelInfo): EngineSource {
    return this.forArchitecture(model.architecture)
  }

  /** The engine that runs an architecture: the main one when it can, otherwise the one made for it. */
  forArchitecture(architecture: string | null): EngineEnvironment {
    const mainRuns =
      architecture !== null && this.main.host().supportedArchitectures?.has(architecture)
    if (architecture && !mainRuns) {
      const extra = this.extras.find((candidate) =>
        candidate.spec.architectures.includes(architecture),
      )
      if (extra) return extra
    }
    return this.main
  }
}
