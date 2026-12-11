/** Small file and JSON helpers used across the app core. */

import { mkdir, readdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

export interface FolderEntry {
  name: string
  path: string
  sizeBytes: number
}

/** The files directly inside a folder, following symlinks (Hugging Face caches use them). */
export async function listFiles(folder: string): Promise<FolderEntry[]> {
  const names = await readdir(folder)
  const entries = await Promise.all(
    names.map(async (name) => {
      const path = join(folder, name)
      try {
        const info = await stat(path)
        return info.isFile() ? { name, path, sizeBytes: info.size } : null
      } catch {
        return null // a dangling link
      }
    }),
  )
  return entries
    .filter((entry): entry is FolderEntry => entry !== null)
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** Parses a JSON file, or returns null when it is missing or malformed. */
export async function readJsonFile(file: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(file, 'utf8'))
  } catch {
    return null
  }
}

export async function readTextFile(file: string): Promise<string | null> {
  try {
    return await readFile(file, 'utf8')
  } catch {
    return null
  }
}

export async function isDirectory(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isDirectory()
  } catch {
    return false
  }
}

export function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

export function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

export async function pathExists(path: string): Promise<boolean> {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

/**
 * Writes JSON through a temporary file and a rename, so a crash mid-write
 * leaves the previous version intact instead of a half-written file.
 */
export async function writeJsonFile(file: string, value: unknown): Promise<void> {
  await mkdir(dirname(file), { recursive: true })
  const temporary = `${file}.${process.pid}.tmp`
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
  await rename(temporary, file)
}

/** The first file called `name` in a folder or any folder inside it, or null. */
export async function findFile(folder: string, name: string): Promise<string | null> {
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
