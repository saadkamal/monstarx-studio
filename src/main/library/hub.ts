/**
 * Hugging Face, where the download list's models come from: which files a
 * model needs, their checksums, and where to fetch them.
 */

import { asNumber, asRecord } from '../files'

export const HUGGING_FACE = 'https://huggingface.co'

export interface HubFile {
  /** A file name at the top of the repository. */
  path: string
  sizeBytes: number
  /** SHA-256 of a large file stored with Git LFS, in hex. */
  sha256: string | null
  /** The Git object id, which checks a small file. */
  gitOid: string
}

/**
 * The files the engine reads: mlx-lm's own list for downloads, at the top of
 * the repository only, and without Python code, which the app never runs.
 */
const WANTED_FILES = [
  /^[^/]+\.json$/,
  /^model[^/]*\.safetensors$/,
  /^tokenizer\.model$/,
  /^[^/]+\.tiktoken$/,
  /^tiktoken\.model$/,
  /^[^/]+\.txt$/,
  /^[^/]+\.jsonl$/,
  /^[^/]+\.jinja$/,
]

export function isWantedFile(path: string): boolean {
  return (
    !path.startsWith('.') &&
    !path.includes('\\') &&
    WANTED_FILES.some((pattern) => pattern.test(path))
  )
}

export class Hub {
  constructor(readonly baseUrl: string = HUGGING_FACE) {}

  /** The files a model needs at a revision, with what checks them. */
  async listFiles(repo: string, revision: string, signal?: AbortSignal): Promise<HubFile[]> {
    const url = `${this.baseUrl}/api/models/${repo}/tree/${revision}?recursive=1`
    const response = await fetch(url, { signal })
    if (!response.ok) throw new HubError(response.status, url)
    const tree: unknown = await response.json()
    if (!Array.isArray(tree)) {
      throw new Error(`Hugging Face sent an unexpected file list for ${repo}.`)
    }
    return tree.flatMap((raw): HubFile[] => {
      const entry = asRecord(raw)
      const path = entry.path
      const size = asNumber(entry.size)
      if (entry.type !== 'file' || typeof path !== 'string' || size === null) return []
      if (!isWantedFile(path) || typeof entry.oid !== 'string') return []
      const lfs = asRecord(entry.lfs)
      const sha256 = typeof lfs.oid === 'string' && /^[0-9a-f]{64}$/.test(lfs.oid) ? lfs.oid : null
      return [{ path, sizeBytes: size, sha256, gitOid: entry.oid }]
    })
  }

  fileUrl(repo: string, revision: string, path: string): string {
    const encoded = path.split('/').map(encodeURIComponent).join('/')
    return `${this.baseUrl}/${repo}/resolve/${revision}/${encoded}`
  }
}

/** Hugging Face answered, but not with the file: gone, private or failing. */
export class HubError extends Error {
  constructor(
    readonly status: number,
    url: string,
  ) {
    super(`Hugging Face answered ${status} for ${url}`)
  }
}
