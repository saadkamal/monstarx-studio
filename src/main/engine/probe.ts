/** Asks a Python environment what it can run, using `resources/engine/probe.py`. */

import { asNumber, asRecord } from '../files'
import { CommandError, run } from './run'

export interface EngineProbe {
  pythonVersion: string
  mlxLmVersion: string
  /** Architectures (`model_type` values) the engine has code for. */
  modelTypes: string[]
  /** The architectures among those whose models it can show images. */
  imageModelTypes: string[]
  /** GPU memory MLX recommends staying under, or null when it does not say. */
  memoryLimitBytes: number | null
  /** The engine can keep a model's experts on the SSD. */
  memorySaver: boolean
  /** The `PROBE_VERSION` that saved this answer. */
  version: number
}

/** Raise it when the probe learns to tell something new, so saved answers are asked again. */
export const PROBE_VERSION = 2

/** The first import compiles the engine's bytecode, which can take a while. */
const PROBE_TIMEOUT_MS = 180_000

export async function probeEngine(pythonPath: string, probeScript: string): Promise<EngineProbe> {
  // -I keeps the user's PYTHONPATH and site packages out of the environment.
  const output = await run(pythonPath, ['-I', probeScript], { timeoutMs: PROBE_TIMEOUT_MS })
  const probe = parseProbe(output)
  if (!probe) throw new CommandError('The engine check printed no result.', output)
  return probe
}

/** Reads the probe's JSON line; throws when the environment has no working engine. */
export function parseProbe(output: string): EngineProbe | null {
  for (const line of output.split('\n').reverse()) {
    if (!line.startsWith('{')) continue
    let parsed: Record<string, unknown>
    try {
      parsed = asRecord(JSON.parse(line))
    } catch {
      continue
    }
    if (parsed.ok !== true) {
      const reason = typeof parsed.error === 'string' ? parsed.error : 'mlx-lm is not installed.'
      throw new CommandError(`This Python environment cannot run MLX models: ${reason}`, output)
    }
    return {
      pythonVersion: String(parsed.python ?? ''),
      mlxLmVersion: String(parsed.mlx_lm ?? ''),
      modelTypes: strings(parsed.model_types),
      memorySaver: parsed.memory_saver === true,
      version: PROBE_VERSION,
      imageModelTypes: strings(parsed.image_model_types),
      memoryLimitBytes: asNumber(asRecord(parsed.device).max_recommended_working_set_size),
    }
  }
  return null
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}
