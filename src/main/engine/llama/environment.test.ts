/**
 * Installs llama.cpp the way the app does on Windows, from stand-in archives
 * whose `llama-server.exe` is a small Node script that answers `--version`
 * and `--list-devices` like the real one. A script runs only where a shebang
 * does, so these tests skip Windows itself.
 */

import { execFileSync } from 'node:child_process'
import { chmod, copyFile, mkdir, writeFile } from 'node:fs/promises'
import { totalmem } from 'node:os'
import { join } from 'node:path'
import type { EnvironmentState } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { temporaryFolder, writeFiles } from '../../testing'
import type { GraphicsCard } from './backend'
import { LlamaEnvironment } from './environment'

/** Reports a graphics card unless the archive it came in was the CUDA build. */
const FAKE_SERVER = `#!/usr/bin/env node
const cuda = __dirname.includes('cuda')
const opencl = __dirname.includes('opencl')
if (process.argv.includes('--version')) console.error('version: 1.1.1-dev (build 12977, commit 1579b0254)')
if (process.argv.includes('--list-devices')) {
  console.log('Available devices:')
  if (opencl) console.log('  GPUOpenCL: Qualcomm(R) Adreno(TM) X1-85 GPU (1024 MiB, 512 MiB free)')
  else if (!cuda) console.log('  Vulkan0: AMD Radeon RX 7900 XT (20464 MiB, 20000 MiB free)')
}
`

const RECENT_NVIDIA: GraphicsCard = {
  vendorId: 0x10de,
  deviceId: 0x2786,
  driverVersion: '32.0.15.8180',
}

async function archive(): Promise<string> {
  const folder = await temporaryFolder()
  const contents = join(folder, 'contents', 'llama-b12977')
  await mkdir(contents, { recursive: true })
  await writeFile(join(contents, 'llama-server.exe'), FAKE_SERVER)
  await chmod(join(contents, 'llama-server.exe'), 0o755)
  const file = join(folder, 'build.zip.tar.gz')
  execFileSync('tar', ['-czf', file, '-C', join(folder, 'contents'), '.'])
  return file
}

/** A stand-in llama-server in a folder of its own, as a store build ships it. */
async function shippedServer(folderName = 'llama'): Promise<string> {
  const folder = join(await temporaryFolder(), folderName)
  await mkdir(folder, { recursive: true })
  const server = join(folder, 'llama-server.exe')
  await writeFile(server, FAKE_SERVER)
  await chmod(server, 0o755)
  return server
}

async function environment(
  options: {
    fails?: boolean
    cards?: GraphicsCard[]
    root?: string
    bundled?: string
    choice?: 'auto' | 'cpu' | 'opencl'
    arch?: string
  } = {},
) {
  const root = options.root ?? (await temporaryFolder())
  const source = await archive()
  const downloads: string[] = []
  const states: EnvironmentState[] = []
  const llama = new LlamaEnvironment({
    rootDir: root,
    choice: () => options.choice ?? 'auto',
    graphicsCards: async () => options.cards ?? [RECENT_NVIDIA],
    bundled: options.bundled ? { serverPath: options.bundled, backend: 'vulkan' } : null,
    onState: (state) => states.push(state),
    platform: 'win32',
    arch: options.arch ?? 'x64',
    retryDelayMs: 1,
    download: async (url, destination, { onProgress }) => {
      downloads.push(url.slice(url.lastIndexOf('/') + 1))
      if (options.fails) throw new Error('getaddrinfo ENOTFOUND github.com')
      onProgress?.(0.5)
      await copyFile(source, destination)
      onProgress?.(1)
    },
  })
  return { llama, root, downloads, states }
}

describe.skipIf(process.platform === 'win32')('installing llama.cpp', () => {
  it('falls back from CUDA when it finds no card, and keeps the build that does', async () => {
    const { llama, downloads, states } = await environment()
    await llama.install()
    expect(downloads).toEqual([
      'llama-b12977-bin-win-cuda-13.5-x64.zip',
      'cudart-llama-bin-win-cuda-13.5-x64.zip',
      'llama-b12977-bin-win-vulkan-x64.zip',
    ])
    expect(llama.getState()).toEqual({
      phase: 'ready',
      engine: 'llama',
      engineVersion: 'llama.cpp 1.1.1',
      backend: 'vulkan',
      devices: [{ name: 'AMD Radeon RX 7900 XT', memoryBytes: 20464 * 1024 * 1024 }],
    })
    expect(states.some((state) => state.phase === 'installing' && state.detail === '50%')).toBe(
      true,
    )
    expect(llama.launcher()).not.toBeNull()
    expect(llama.host()).toMatchObject({
      memoryLimitBytes: 20464 * 1024 * 1024,
      supportedArchitectures: expect.any(Set),
    })
    expect(llama.host().supportedArchitectures?.has('qwen3')).toBe(true)
  })

  it('finds an installed build at the next start, without downloading again', async () => {
    const first = await environment()
    await first.llama.install()
    const again = await environment({ root: first.root })
    await again.llama.detect()
    expect(again.llama.getState()).toMatchObject({ phase: 'ready', backend: 'vulkan' })
    expect(again.downloads).toEqual([])
  })

  it('replaces a build from an earlier version of the app by itself', async () => {
    const root = await temporaryFolder()
    await writeFiles(join(root, 'llama'), {
      'installed.json': {
        id: 'b12000-vulkan-x64',
        backend: 'vulkan',
        serverPath: join(root, 'llama', 'b12000-vulkan-x64', 'llama-server.exe'),
        probe: { version: '1.0.0', build: 'b12000', devices: [] },
      },
      'b12000-vulkan-x64/llama-server.exe': 'old',
    })
    const { llama } = await environment({ root, cards: [] })
    await llama.detect()
    await expect.poll(() => llama.getState().phase, { timeout: 10_000 }).toBe('ready')
    expect(llama.getState()).toMatchObject({ backend: 'cpu', engineVersion: 'llama.cpp 1.1.1' })
  })

  it('counts the memory of an ARM PC once, for its graphics chip and the processor', async () => {
    const { llama, downloads } = await environment({ arch: 'arm64', cards: [], choice: 'opencl' })
    await llama.install()
    expect(downloads).toEqual(['llama-b12977-bin-win-opencl-adreno-arm64.zip'])
    expect(llama.getState()).toMatchObject({
      backend: 'opencl',
      devices: [{ name: 'Qualcomm(R) Adreno(TM) X1-85 GPU' }],
    })
    const { memoryLimitBytes, memorySpillBytes } = llama.host()
    expect(memoryLimitBytes).toBe(1024 * 1024 * 1024)
    expect((memoryLimitBytes ?? 0) + (memorySpillBytes ?? 0)).toBe(Math.round(totalmem() * 0.7))
  })

  it('replaces the build for another processor by itself', async () => {
    const x64 = await environment({ cards: [] })
    await x64.llama.install()
    const arm = await environment({ root: x64.root, arch: 'arm64', cards: [] })
    await arm.llama.detect()
    await expect.poll(() => arm.llama.getState().phase, { timeout: 10_000 }).toBe('ready')
    expect(arm.downloads).toEqual(['llama-b12977-bin-win-cpu-arm64.zip'])
  })

  it('stops at a failed download instead of trying a smaller build', async () => {
    const { llama, downloads } = await environment({ fails: true })
    await llama.install()
    expect(downloads).toEqual([
      'llama-b12977-bin-win-cuda-13.5-x64.zip',
      'llama-b12977-bin-win-cuda-13.5-x64.zip',
      'llama-b12977-bin-win-cuda-13.5-x64.zip',
    ])
    expect(llama.getState()).toMatchObject({
      phase: 'failed',
      error: {
        message: 'The engine could not be installed.',
        details: expect.stringContaining('ENOTFOUND'),
      },
    })
  })

  describe('shipped with the app, as in a store build', () => {
    it('checks the build it ships with, and downloads nothing', async () => {
      const { llama, downloads } = await environment({ bundled: await shippedServer() })
      await llama.detect()
      await expect.poll(() => llama.getState().phase).toBe('ready')
      expect(llama.getState()).toMatchObject({
        backend: 'vulkan',
        devices: [{ name: 'AMD Radeon RX 7900 XT' }],
      })
      expect(downloads).toEqual([])
      expect(llama.backends()).toEqual(['vulkan', 'cpu'])
    })

    it('remembers the check, and runs on the processor when Settings say so', async () => {
      const server = await shippedServer()
      const first = await environment({ bundled: server })
      await first.llama.detect()
      await expect.poll(() => first.llama.getState().phase).toBe('ready')

      const again = await environment({ bundled: server, root: first.root, choice: 'cpu' })
      await again.llama.detect()
      // Ready at once, from the saved check, without running the server again.
      expect(again.llama.getState()).toMatchObject({ phase: 'ready', backend: 'cpu', devices: [] })
      expect(again.llama.host()).toMatchObject({ memoryIsSystem: true })
    })

    it('runs on the processor when the graphics build finds no card', async () => {
      // The stand-in reports no card from a folder named for CUDA.
      const { llama } = await environment({ bundled: await shippedServer('cuda-like') })
      await llama.detect()
      await expect.poll(() => llama.getState().phase).toBe('ready')
      expect(llama.getState()).toMatchObject({ backend: 'cpu', devices: [] })
    })
  })
})
