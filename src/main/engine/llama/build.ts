/**
 * The llama.cpp build this version of the app runs, pinned like the MLX
 * engine: every download is named here with its size and SHA-256, and a file
 * that does not match is refused.
 *
 * llama.cpp publishes one build per graphics API. The app downloads one of
 * them, for this computer's graphics card (see `backend.ts`). The CUDA build
 * also needs NVIDIA's CUDA runtime, which comes as a second archive.
 */

import type { LlamaBackend } from '@shared/types'
import pins from './builds.json'

/**
 * llama.cpp v1.1.1, published on 4 December 2026, and its archives by
 * `<platform>-<arch>`, then by backend. The pins live in builds.json, which
 * scripts/bundle-llama.mjs reads too.
 */
export const LLAMA_BUILD = { version: pins.version, tag: pins.tag } as const

export interface LlamaArchive {
  name: string
  sizeBytes: number
  sha256: string
}

export interface LlamaDownload {
  /** Names the folder it is unpacked into; change it whenever the archives change. */
  id: string
  backend: LlamaBackend
  /** Unpacked into one folder, in this order. */
  archives: LlamaArchive[]
}

const DOWNLOADS: Record<string, Partial<Record<LlamaBackend, LlamaArchive[]>>> = pins.downloads

/** The backends llama.cpp offers for this computer, best first. */
export function availableBackends(
  platform: string = process.platform,
  arch: string = process.arch,
): LlamaBackend[] {
  const builds = DOWNLOADS[`${platform}-${arch}`] ?? {}
  const order: LlamaBackend[] = ['metal', 'cuda', 'opencl', 'vulkan', 'cpu']
  return order.filter((backend) => builds[backend] !== undefined)
}

/** The download for a backend on this computer, or null when llama.cpp has none. */
export function llamaDownload(
  backend: LlamaBackend,
  platform: string = process.platform,
  arch: string = process.arch,
): LlamaDownload | null {
  const archives = DOWNLOADS[`${platform}-${arch}`]?.[backend]
  if (!archives) return null
  return { id: `${LLAMA_BUILD.tag}-${backend}-${arch}`, backend, archives }
}

export function archiveUrl(archive: LlamaArchive): string {
  return `https://github.com/ggml-org/llama.cpp/releases/download/${LLAMA_BUILD.tag}/${archive.name}`
}

export function downloadSize(download: LlamaDownload): number {
  return download.archives.reduce((total, archive) => total + archive.sizeBytes, 0)
}
