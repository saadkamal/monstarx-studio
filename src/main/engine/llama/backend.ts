/**
 * Which llama.cpp build suits this computer's graphics card.
 *
 * The choice is made from what the system says about its graphics cards
 * before anything is downloaded, so an NVIDIA card gets the CUDA build, which
 * is fastest there, and any other card the Vulkan build. If the build then
 * finds no card it can use, the engine falls back to the next one.
 */

import type { BackendChoice, LlamaBackend } from '@shared/types'
import { availableBackends } from './build'

/** A graphics card as Chromium describes it (`app.getGPUInfo('basic').gpuDevice`). */
export interface GraphicsCard {
  vendorId: number
  deviceId: number
  /** As Windows reports it, such as `32.0.15.6094` for NVIDIA's 560.94. */
  driverVersion?: string
}

const NVIDIA = 0x10de
const AMD = 0x1002
const INTEL = 0x8086

/**
 * NVIDIA device ids by generation, as far as the CUDA build cares. CUDA 13
 * runs Turing (GeForce 16 and RTX 20) and later; older cards use Vulkan. The
 * build carries compiled code for RTX 30 and later, which runs on driver 580
 * and later. Turing, and data-centre cards such as the A100 and H100, run
 * code the driver compiles itself, which needs driver 620.
 */
const FIRST_TURING_DEVICE = 0x1e00
const FIRST_RTX_30_DEVICE = 0x2200
const HOPPER_DEVICES = [0x2300, 0x23ff]

/** The oldest NVIDIA drivers that run the CUDA 13.5 build. */
export const MIN_CUDA_DRIVER = 580
const MIN_CUDA_DRIVER_COMPILING = 620

/**
 * The backend to use, best first: the user's choice when this computer has
 * that build, otherwise the best one for its graphics cards.
 */
export function chooseBackends(
  choice: BackendChoice,
  cards: GraphicsCard[],
  platform: string = process.platform,
  arch: string = process.arch,
): LlamaBackend[] {
  const available = availableBackends(platform, arch)
  if (choice !== 'auto' && available.includes(choice)) {
    return [choice, ...available.filter((backend) => backend !== choice && backend === 'cpu')]
  }
  if (available.includes('metal')) return ['metal']
  const wanted: LlamaBackend[] = []
  if (cards.some(runsCuda)) wanted.push('cuda')
  // On ARM, llama.cpp's processor build is faster than its Vulkan build on the
  // graphics chips those computers have. Its OpenCL build for the Adreno chip in
  // a Snapdragon can be chosen in Settings.
  if (arch !== 'arm64' && cards.some(hasGraphicsCard)) wanted.push('vulkan')
  wanted.push('cpu')
  return wanted.filter((backend) => available.includes(backend))
}

function runsCuda(card: GraphicsCard): boolean {
  if (card.vendorId !== NVIDIA || card.deviceId < FIRST_TURING_DEVICE) return false
  const driver = nvidiaDriver(card.driverVersion)
  // Without a version, the engine's own check after the download decides.
  if (driver === null) return true
  const [hopperFirst = 0, hopperLast = 0] = HOPPER_DEVICES
  const compiles =
    card.deviceId < FIRST_RTX_30_DEVICE ||
    (card.deviceId >= hopperFirst && card.deviceId <= hopperLast)
  return driver >= (compiles ? MIN_CUDA_DRIVER_COMPILING : MIN_CUDA_DRIVER)
}

function hasGraphicsCard(card: GraphicsCard): boolean {
  return card.vendorId === NVIDIA || card.vendorId === AMD || card.vendorId === INTEL
}

/**
 * NVIDIA's own version number from the one Windows reports: the last five
 * digits of the last two parts, so `32.0.15.6094` is 560.94. Returns the major
 * version, or null when the text is not in that form.
 */
export function nvidiaDriver(version: string | undefined): number | null {
  const parts = version?.split('.') ?? []
  if (parts.length !== 4 || !parts.every((part) => /^\d+$/.test(part))) return null
  const digits = `${parts[2]}${parts[3]?.padStart(4, '0')}`.slice(-5)
  return Number(digits.slice(0, 3))
}
