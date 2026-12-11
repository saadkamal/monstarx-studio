/**
 * Installs llama.cpp the way the app does on Windows, from stand-in archives
 * whose `llama-server.exe` is a small Node script that answers `--version`
 * and `--list-devices` like the real one. A script runs only where a shebang
 * does, so these tests skip Windows itself.
 */

import { execFileSync } from 'node:child_process'
import { chmod, copyFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { EnvironmentState } from '@shared/types'
import { describe, expect, it } from 'vitest'
import { temporaryFolder, writeFiles } from '../../testing'
import type { GraphicsCard } from './backend'
import { LlamaEnvironment } from './environment'

/** Reports a graphics card unless the archive it came in was the CUDA build. */
const FAKE_SERVER = `#!/usr/bin/env node
const cuda = __dirname.includes('cuda')
if (process.argv.includes('--version')) console.error('version: 1.1.1-dev (build 12977, commit 1579b0254)')
if (process.argv.includes('--list-devices')) {
  console.log('Available devices:')
  if (!cuda) console.log('  Vulkan0: AMD Radeon RX 7900 XT (20464 MiB, 20000 MiB free)')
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

async function environment(
  options: { fails?: boolean; cards?: GraphicsCard[]; root?: string } = {},
) {
  const root = options.root ?? (await temporaryFolder())
  const source = await archive()
  const downloads: string[] = []
  const states: EnvironmentState[] = []
  const llama = new LlamaEnvironment({
    rootDir: root,
    choice: () => 'auto',
    graphicsCards: async () => options.cards ?? [RECENT_NVIDIA],
    onState: (state) => states.push(state),
    platform: 'win32',
    arch: 'x64',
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
})
