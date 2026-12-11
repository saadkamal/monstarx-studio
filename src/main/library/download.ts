/**
 * Downloads one model's files into a folder, in a way that can stop at any
 * point and continue later.
 *
 * The folder first gets a manifest: the file list at the pinned revision,
 * with the checksum Hugging Face publishes for each file. A large file that
 * stopped part-way continues from where it stopped. Every file is checked
 * against its checksum before it counts as done, so a damaged or changed file
 * never ends up in a model.
 */

import { createHash, type Hash } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, rm, stat } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { setTimeout as sleep } from 'node:timers/promises'
import { asRecord, readJsonFile, writeJsonFile } from '../files'
import { type Hub, HubError, type HubFile } from './hub'

/** The manifest's name. A model downloaded by the app keeps it, so it knows where it came from. */
export const MANIFEST_FILE = '.monstarx-download.json'

export interface Manifest {
  catalogId: string
  repo: string
  revision: string
  files: HubFile[]
  /** Files that arrived whole and passed their check. */
  done: string[]
}

export interface DownloadModelOptions {
  hub: Hub
  /** The folder the files go into; it is created when missing. */
  folder: string
  catalogId: string
  repo: string
  revision: string
  /**
   * The files to fetch, when the list names them, as it does for a GGUF
   * build. Otherwise the files mlx-lm reads are listed from the repository.
   */
  files?: HubFile[]
  signal: AbortSignal
  /** Reports how much of the model is on disk. */
  onProgress: (receivedBytes: number, totalBytes: number) => void
  /** The first wait before trying a file again; each later wait doubles. */
  retryDelayMs?: number
}

/** Files fetched side by side. One connection rarely uses a fast line in full. */
const PARALLEL_FILES = 3
const ATTEMPTS_PER_FILE = 5
const RETRY_DELAY_MS = 1000

/** A file arrived, but does not match its checksum. */
export class DamagedFileError extends Error {}

/** Downloads every file in the manifest that is not done yet. */
export async function downloadModel(options: DownloadModelOptions): Promise<Manifest> {
  const { hub, folder, repo, revision, signal } = options
  await mkdir(folder, { recursive: true })
  let manifest = await readManifest(folder)
  if (!manifest || manifest.repo !== repo || manifest.revision !== revision) {
    const files = options.files ?? (await hub.listFiles(repo, revision, signal))
    if (!files.some((file) => /\.(safetensors|gguf)$/.test(file.path))) {
      throw new Error(`${repo} has no model weights at revision ${revision}.`)
    }
    manifest = { catalogId: options.catalogId, repo, revision, files, done: [] }
    await writeJsonFile(join(folder, MANIFEST_FILE), manifest)
  }
  const current = manifest

  const onDisk = new Map<string, number>()
  for (const file of current.files) {
    const done = current.done.includes(file.path)
    onDisk.set(file.path, done ? file.sizeBytes : await partialSize(localPath(folder, file), file))
  }
  const totalBytes = current.files.reduce((total, file) => total + file.sizeBytes, 0)
  const report = () => {
    let received = 0
    for (const bytes of onDisk.values()) received += bytes
    options.onProgress(received, totalBytes)
  }
  report()

  let manifestWrites = Promise.resolve()
  const markDone = (file: HubFile) => {
    current.done.push(file.path)
    manifestWrites = manifestWrites.then(() => writeJsonFile(join(folder, MANIFEST_FILE), current))
  }
  // Largest first, so the long files start early and run side by side.
  const pending = current.files
    .filter((file) => !current.done.includes(file.path))
    .sort((a, b) => b.sizeBytes - a.sizeBytes)

  try {
    await inParallel(pending, PARALLEL_FILES, signal, async (file, fileSignal) => {
      await withRetries(fileSignal, options.retryDelayMs ?? RETRY_DELAY_MS, () =>
        fetchFile(hub.fileUrl(repo, revision, file.path), localPath(folder, file), file, {
          signal: fileSignal,
          onBytes: (bytes) => {
            onDisk.set(file.path, bytes)
            report()
          },
        }),
      )
      markDone(file)
    })
  } finally {
    // A stopped download ends only once the manifest is written. Cancelling
    // deletes the folder next, and a write still under way would fail that
    // on Windows or bring the folder back.
    await manifestWrites
  }
  return current
}

/** The manifest of a download, or null when the folder has none or it is damaged. */
export async function readManifest(folder: string): Promise<Manifest | null> {
  const record = asRecord(await readJsonFile(join(folder, MANIFEST_FILE)))
  const { catalogId, repo, revision, files, done } = record
  if (
    typeof catalogId !== 'string' ||
    typeof repo !== 'string' ||
    typeof revision !== 'string' ||
    !Array.isArray(files) ||
    !Array.isArray(done)
  ) {
    return null
  }
  const parsed = files.map(asRecord).flatMap((file): HubFile[] =>
    typeof file.path === 'string' &&
    typeof file.sizeBytes === 'number' &&
    typeof file.gitOid === 'string'
      ? [
          {
            path: file.path,
            sizeBytes: file.sizeBytes,
            sha256: typeof file.sha256 === 'string' ? file.sha256 : null,
            gitOid: file.gitOid,
          },
        ]
      : [],
  )
  return {
    catalogId,
    repo,
    revision,
    files: parsed,
    done: done.filter((path): path is string => typeof path === 'string'),
  }
}

/** How much of a download is on disk, for showing a stopped one. */
export async function bytesOnDisk(folder: string, manifest: Manifest): Promise<number> {
  let total = 0
  for (const file of manifest.files) {
    total += manifest.done.includes(file.path)
      ? file.sizeBytes
      : await partialSize(localPath(folder, file), file)
  }
  return total
}

/**
 * Where a file is saved: in the model's folder by its name alone, which is
 * where llama.cpp looks for the other parts of a split GGUF model.
 */
function localPath(folder: string, file: HubFile): string {
  return join(folder, basename(file.path))
}

interface FetchOptions {
  signal: AbortSignal
  onBytes: (bytesOnDisk: number) => void
}

async function fetchFile(
  url: string,
  path: string,
  file: HubFile,
  { signal, onBytes }: FetchOptions,
): Promise<void> {
  // A small file is checked by its Git id, which covers the whole file, so it
  // is always fetched whole. A large one continues where it stopped.
  let have = file.sha256 ? await partialSize(path, file) : 0
  let hash = newHash(file)
  if (have > 0) await feedFile(path, hash, signal)

  const response = await fetch(url, {
    signal,
    headers: have > 0 ? { Range: `bytes=${have}-` } : undefined,
  })
  const alreadyWhole = response.status === 416 && have === file.sizeBytes
  if (!alreadyWhole) {
    if (!response.ok || !response.body) throw new HubError(response.status, url)
    if (have > 0 && response.status !== 206) {
      // The server sent the whole file instead of the rest: start the file over.
      have = 0
      hash = newHash(file)
    }
    let received = have
    const meter = new Transform({
      transform(chunk: Buffer, _encoding, done) {
        hash.update(chunk)
        received += chunk.length
        onBytes(received)
        done(null, chunk)
      },
    })
    await pipeline(
      Readable.fromWeb(response.body),
      meter,
      createWriteStream(path, { flags: have > 0 ? 'a' : 'w' }),
      { signal },
    )
  } else {
    await response.body?.cancel()
  }

  const size = (await stat(path)).size
  const digest = hash.digest('hex')
  if (size !== file.sizeBytes || digest !== (file.sha256 ?? file.gitOid)) {
    await rm(path, { force: true })
    onBytes(0)
    throw new DamagedFileError(`${file.path} does not match its checksum.`)
  }
}

/** SHA-256 for a large file; for a small one, the hash Git names it by. */
function newHash(file: HubFile): Hash {
  if (file.sha256) return createHash('sha256')
  return createHash('sha1').update(`blob ${file.sizeBytes}\0`)
}

/** Feeds the part of a file already on disk into a hash, before the rest arrives. */
async function feedFile(path: string, hash: Hash, signal: AbortSignal): Promise<void> {
  for await (const chunk of createReadStream(path, { signal })) hash.update(chunk as Buffer)
}

/** Bytes of a file on disk. A file longer than it should be is damaged and removed. */
async function partialSize(path: string, file: HubFile): Promise<number> {
  try {
    const { size } = await stat(path)
    if (size <= file.sizeBytes) return size
    await rm(path, { force: true })
  } catch {
    // Not started yet.
  }
  return 0
}

/** Retries a file after network trouble or a bad checksum, waiting longer each time. */
async function withRetries(
  signal: AbortSignal,
  delayMs: number,
  action: () => Promise<void>,
): Promise<void> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      await action()
      return
    } catch (error) {
      if (signal.aborted || attempt >= ATTEMPTS_PER_FILE || isPermanent(error)) throw error
      await sleep(delayMs * 2 ** (attempt - 1), undefined, { signal })
    }
  }
}

/** Errors that another try cannot fix: a missing file, no access, a full disk. */
function isPermanent(error: unknown): boolean {
  if (error instanceof HubError) {
    return error.status >= 400 && error.status < 500 && error.status !== 408 && error.status !== 429
  }
  const code = (error as NodeJS.ErrnoException | null)?.code
  return code === 'ENOSPC' || code === 'EACCES' || code === 'EROFS'
}

/**
 * Runs `work` on every item, `limit` at a time. The first failure stops the
 * rest and is the one reported.
 */
async function inParallel<T>(
  items: readonly T[],
  limit: number,
  signal: AbortSignal,
  work: (item: T, signal: AbortSignal) => Promise<void>,
): Promise<void> {
  const stop = new AbortController()
  const onAbort = () => stop.abort(signal.reason)
  signal.addEventListener('abort', onAbort, { once: true })
  let next = 0
  let failure: unknown = null
  const worker = async () => {
    while (failure === null && !stop.signal.aborted && next < items.length) {
      const item = items[next++] as T
      try {
        await work(item, stop.signal)
      } catch (error) {
        if (failure === null) failure = error
        stop.abort(error)
      }
    }
  }
  try {
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  } finally {
    signal.removeEventListener('abort', onAbort)
  }
  if (failure !== null) throw failure
  signal.throwIfAborted()
}
