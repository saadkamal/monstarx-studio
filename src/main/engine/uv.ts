/**
 * Fetches uv, the tool that creates Python environments for engines.
 *
 * uv is a single binary that also downloads Python itself, so the app needs
 * nothing preinstalled. The version and the checksum of each build are
 * pinned; a download that does not match is rejected.
 */

import { chmod, mkdir, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { findFile, pathExists } from '../files'
import { downloadFile, extract } from './download'
import pins from './uv.json'

/**
 * uv's version and the checksum of each of its builds, by `<platform>-<arch>`.
 * The pins live in uv.json, which scripts/bundle-mlx.mjs reads too.
 */
const UV_VERSION = pins.version
const UV_BUILDS: Record<string, { asset: string; sha256: string }> = pins.builds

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
    await extract(archive, unpacked)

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
