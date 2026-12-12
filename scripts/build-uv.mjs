import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

/** uv, checked against the checksum the app pins for it. */
export async function fetchUv(work) {
  const uvPins = JSON.parse(
    readFileSync(new URL('../src/main/engine/uv.json', import.meta.url), 'utf8'),
  )
  const build = uvPins.builds['darwin-arm64']
  const url = `https://github.com/astral-sh/uv/releases/download/${uvPins.version}/${build.asset}`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url} answered ${response.status}.`)
  const bytes = Buffer.from(await response.arrayBuffer())
  if (createHash('sha256').update(bytes).digest('hex') !== build.sha256) {
    throw new Error(`${build.asset} does not match its checksum.`)
  }
  const archive = join(work, build.asset)
  writeFileSync(archive, bytes)
  execFileSync('tar', ['-xzf', archive, '-C', work])
  const binary = join(work, build.asset.replace(/\.tar\.gz$/, ''), 'uv')
  if (!existsSync(binary)) throw new Error('The uv download has no uv.')
  return binary
}
