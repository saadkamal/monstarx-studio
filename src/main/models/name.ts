import { basename, dirname } from 'node:path'

/**
 * A readable name for a model folder. A Hugging Face cache snapshot
 * (`…/models--org--name/snapshots/<revision>`) becomes `org/name`.
 */
export function displayName(folder: string): string {
  const parent = dirname(folder)
  if (basename(parent) === 'snapshots') {
    const repo = /^models--(.+)$/.exec(basename(dirname(parent)))?.[1]
    if (repo) return repo.replaceAll('--', '/')
  }
  return basename(folder)
}
