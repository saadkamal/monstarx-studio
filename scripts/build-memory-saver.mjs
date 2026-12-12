// Build the extension once on the developer or CI Mac. Customers need no compiler.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fetchUv } from './build-uv.mjs'

if (process.platform !== 'darwin' || process.arch !== 'arm64') process.exit(0)
const root = resolve(import.meta.dirname, '..')
const source = join(root, 'native/memory-saver')
const dest = join(root, 'resources/engine/memory_saver')
const binary = join(dest, '_qwen4_ssd_pager.cpython-312-darwin.so')
const stamp = join(root, 'build/memory-saver.sha256')
const hash = createHash('sha256')
for (const f of ['pager.cpp', 'CMakeLists.txt', 'pyproject.toml'])
  hash.update(readFileSync(join(source, f)))
hash.update(readFileSync(import.meta.filename))
const digest = hash.digest('hex')
if (existsSync(binary) && existsSync(stamp) && readFileSync(stamp, 'utf8') === digest)
  process.exit(0)

const work = mkdtempSync(join(tmpdir(), 'studio-pager-'))
try {
  const uv = await fetchUv(work)
  execFileSync(uv, ['build', '--wheel', '--python', '3.12', '--out-dir', work, source], {
    stdio: 'inherit',
    env: { ...process.env, UV_NO_CONFIG: '1', MACOSX_DEPLOYMENT_TARGET: '14.0' },
  })
  const wheel = readdirSync(work).find((file) => file.endsWith('.whl'))
  if (!wheel) throw new Error('Memory Saver build produced no wheel.')
  const bytes = execFileSync('unzip', [
    '-p',
    join(work, wheel),
    '_qwen4_ssd_pager.cpython-312-darwin.so',
  ])
  const staging = join(dest, `pager-${process.pid}.partial`)
  writeFileSync(staging, bytes, { mode: 0o755 })
  renameSync(staging, binary)
  mkdirSync(join(root, 'build'), { recursive: true })
  writeFileSync(stamp, digest)
} finally {
  rmSync(work, { recursive: true, force: true })
}
