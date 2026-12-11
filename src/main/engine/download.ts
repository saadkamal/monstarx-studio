/** Downloads a file and verifies it against a pinned SHA-256 checksum, and unpacks archives. */

import { createHash } from 'node:crypto'
import { createWriteStream } from 'node:fs'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { run } from './run'

export interface DownloadOptions {
  /** Expected SHA-256 of the file, in hex. */
  sha256: string
  /** Called with the share downloaded, 0 to 1, when the server reports a size. */
  onProgress?: (fraction: number) => void
}

export async function downloadFile(
  url: string,
  destination: string,
  options: DownloadOptions,
): Promise<void> {
  const response = await fetch(url, { redirect: 'follow' })
  if (!response.ok || !response.body) {
    throw new Error(`Download failed with status ${response.status}: ${url}`)
  }

  const total = Number(response.headers.get('content-length')) || 0
  const hash = createHash('sha256')
  let received = 0
  const meter = new Transform({
    transform(chunk: Buffer, _encoding, done) {
      hash.update(chunk)
      received += chunk.length
      if (total > 0) options.onProgress?.(Math.min(received / total, 1))
      done(null, chunk)
    },
  })

  try {
    await pipeline(Readable.fromWeb(response.body), meter, createWriteStream(destination))
    const actual = hash.digest('hex')
    if (actual !== options.sha256.toLowerCase()) {
      throw new Error(`The downloaded file is damaged or was changed (checksum ${actual}).`)
    }
  } catch (error) {
    await rm(destination, { force: true })
    throw error
  }
}

/**
 * Unpacks a .zip or .tar.gz archive into a folder with bsdtar, which ships
 * with macOS and with Windows 10 and later and reads both. On Windows it is
 * named by its full path: a `tar` from Git for Windows earlier on the path
 * cannot read a .zip.
 */
export async function extract(archive: string, folder: string): Promise<void> {
  const tar =
    process.platform === 'win32'
      ? join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe')
      : 'tar'
  await run(tar, ['-xf', archive, '-C', folder])
}
