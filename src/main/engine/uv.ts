/**
 * Fetches uv, the tool that creates Python environments for engines.
 *
 * uv is a single binary that also downloads Python itself, so the app needs
 * nothing preinstalled. The version and the checksum of each build are pinned
 * here; a download that does not match is rejected.
 */

import { chmod, mkdir, readdir, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pathExists } from '../files'
import { downloadFile } from './download'
import { run } from './run'

const UV_VERSION = '0.13.13'

const UV_BUILDS: Record<string, { asset: string; sha256: string }> = {
  'darwin-arm64': {
    asset: 'uv-aarch64-apple-darwin.tar.gz',
    sha256: '9e859ab62a9ad9a37ad8f33bb6982fd1529f1d6cd166355b77eb30fec703a5e5',
  },
  'darwin-x64': {
    asset: 'uv-x86_64-apple-darwin.tar.gz',
    sha256: '3d03adbdd9f943190a6cc21042396d084f5389a2f2fdeea947616ed8f39d90f5',
  },
  'win32-x64': {
    asset: 'uv-x86_64-pc-windows-msvc.zip',
    sha256: 'b656d0fee47bfac6d2656743c74131b248aaadcfa7359fa0b0c05b07d8ed576a',
  },
  'win32-arm64': {
    asset: 'uv-aarch64-pc-windows-msvc.zip',
    sha256: 'c01879cbb34ff21add63abe9a3ff44ce164eebf630b559b9a0fc3776604a86b9',
  },
}

const BINARY_NAME = process.platform === 'win32' ? 'uv.exe' : 'uv'

/** Returns the path of the uv binary, downloading it into `toolsDir` on first use. */
export async function ensureUv(
  toolsDir: string,
  onProgress?: (fraction: number) => void,
): Promise<string> {
  const home = join(toolsDir, `uv-${UV_VERSION}`)
  const binary = join(home, BINARY_NAME)
  if (await pathExists(binary)) return binary

  const build = UV_BUILDS[`${process.platform}-${process.arch}`]
  if (!build) throw new Error(`uv has no build for ${process.platform} on ${process.arch}.`)

  await mkdir(toolsDir, { recursive: true })
  const archive = join(toolsDir, build.asset)
  const unpacked = `${home}.partial`
  try {
    const url = `https://github.com/astral-sh/uv/releases/download/${UV_VERSION}/${build.asset}`
    await downloadFile(url, archive, { sha256: build.sha256, onProgress })

    await rm(unpacked, { recursive: true, force: true })
    await mkdir(unpacked, { recursive: true })
    // bsdtar ships with macOS and Windows and reads both .tar.gz and .zip.
    await run('tar', ['-xf', archive, '-C', unpacked])

    const extracted = await findFile(unpacked, BINARY_NAME)
    if (!extracted) throw new Error(`The uv download did not contain ${BINARY_NAME}.`)
    await mkdir(home, { recursive: true })
    await rename(extracted, binary)
    await chmod(binary, 0o755)
    return binary
  } finally {
    await rm(archive, { force: true })
    await rm(unpacked, { recursive: true, force: true })
  }
}

async function findFile(folder: string, name: string): Promise<string | null> {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name)
    if (entry.isFile() && entry.name === name) return path
    if (entry.isDirectory()) {
      const nested = await findFile(path, name)
      if (nested) return nested
    }
  }
  return null
}
