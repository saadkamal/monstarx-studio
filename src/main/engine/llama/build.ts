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

/** llama.cpp v1.1.1, published on 4 December 2026. */
export const LLAMA_BUILD = {
  version: '1.1.1',
  tag: 'b12977',
} as const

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

/** Builds by `<platform>-<arch>`, then by backend. */
const DOWNLOADS: Record<string, Partial<Record<LlamaBackend, LlamaArchive[]>>> = {
  'win32-x64': {
    cuda: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-win-cuda-13.5-x64.zip`,
        sizeBytes: 234_761_095,
        sha256: '9498ee96fc0f1864422d0d9cc82edb0d5e604e3dc1b4dc80560d356a5d623a6e',
      },
      {
        name: 'cudart-llama-bin-win-cuda-13.5-x64.zip',
        sizeBytes: 426_314_199,
        sha256: 'c2bf4cc202bfbaaa7a0b75f5082457c3811326947bb216059b72839d844e9cba',
      },
    ],
    vulkan: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-win-vulkan-x64.zip`,
        sizeBytes: 38_599_391,
        sha256: '7eb25d19b6279242eadcd6bca45a1ffb2660b7de7fe074014ae6e2dc739c511f',
      },
    ],
    cpu: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-win-cpu-x64.zip`,
        sizeBytes: 25_598_865,
        sha256: '1c61e1b217253870cd32b1f8b066c8d9873776b30a3f26720f33468361dd78f8',
      },
    ],
  },
  'win32-arm64': {
    vulkan: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-win-vulkan-arm64.zip`,
        sizeBytes: 26_096_892,
        sha256: '11536dfbebeeecb78a628d7d25cc21cc620f685e90d1493b8cbf334078f79563',
      },
    ],
    cpu: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-win-cpu-arm64.zip`,
        sizeBytes: 13_533_655,
        sha256: '623c2062368a14660c16d837c6b9c71e36981f21ed0bb80e226ac631552f0782',
      },
    ],
  },
  // For developing and testing the llama.cpp engine on a Mac.
  'darwin-arm64': {
    metal: [
      {
        name: `llama-${LLAMA_BUILD.tag}-bin-macos-arm64.tar.gz`,
        sizeBytes: 17_066_377,
        sha256: '3eca6041c3a4e1a42c56136c34b88c55f5dc52028b8947f3e688548de1d7b1c9',
      },
    ],
  },
}

/** The backends llama.cpp offers for this computer, best first. */
export function availableBackends(
  platform: string = process.platform,
  arch: string = process.arch,
): LlamaBackend[] {
  const builds = DOWNLOADS[`${platform}-${arch}`] ?? {}
  const order: LlamaBackend[] = ['metal', 'cuda', 'vulkan', 'cpu']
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
