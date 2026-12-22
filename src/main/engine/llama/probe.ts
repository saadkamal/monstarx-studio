/**
 * Asks an installed llama.cpp build what it is and which graphics cards it
 * can use, with `llama-server --version` and `--list-devices`.
 */

import type { GpuDevice } from '@shared/types'
import { CommandError, run } from '../run'

export interface LlamaProbe {
  /** For example `1.1.1`. */
  version: string
  /** For example `b12977`. */
  build: string
  /** The graphics devices it found, with their memory. Empty when it runs on the processor. */
  devices: GpuDevice[]
}

/** Loading the GPU drivers for the first time can take a while. */
const PROBE_TIMEOUT_MS = 60_000

/**
 * Device names as llama.cpp's backends list them: `CUDA0`, `Vulkan1`,
 * `MTL0`, and `GPUOpenCL` without a number. Others, such as `BLAS` and `CPU`,
 * are not graphics cards.
 */
const GPU_DEVICE = /^((CUDA|Vulkan|MTL|ROCm|SYCL)\d+|GPUOpenCL)$/

export async function probeLlama(serverPath: string): Promise<LlamaProbe> {
  const version = await run(serverPath, ['--version'], { timeoutMs: PROBE_TIMEOUT_MS })
  const devices = await run(serverPath, ['--list-devices'], { timeoutMs: PROBE_TIMEOUT_MS })
  const parsed = parseVersion(version)
  if (!parsed) throw new CommandError('llama-server did not say which version it is.', version)
  return { ...parsed, devices: parseDevices(devices) }
}

/** `version: 1.1.1-dev (build 12977, commit 1579b0254)`. */
export function parseVersion(output: string): { version: string; build: string } | null {
  const match = /version:\s*(\S+?)(?:-\w+)?\s*\(build (\d+)/.exec(output)
  if (!match?.[1] || !match[2]) return null
  return { version: match[1], build: `b${match[2]}` }
}

/**
 * The graphics devices in `--list-devices` output, one per line after
 * "Available devices:", such as
 * `  Vulkan0: NVIDIA GeForce RTX 4070 (12282 MiB, 11034 MiB free)`.
 */
export function parseDevices(output: string): GpuDevice[] {
  const devices: GpuDevice[] = []
  for (const line of output.split('\n')) {
    const match = /^\s*(\w+):\s+(.+?)\s+\((\d+) MiB, \d+ MiB free\)\s*$/.exec(line)
    if (!match?.[1] || !match[2] || !GPU_DEVICE.test(match[1])) continue
    const mebibytes = Number(match[3])
    devices.push({ name: match[2], memoryBytes: mebibytes > 0 ? mebibytes * 1024 * 1024 : null })
  }
  return devices
}
