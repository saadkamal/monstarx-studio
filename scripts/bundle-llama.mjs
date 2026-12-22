// Puts the pinned llama.cpp build inside the Microsoft Store package, which
// may not download programs. It downloads the build, checks it against its
// pinned checksum, and lays out what llama-server needs in
// build/llama/<target>, where electron-builder.msstore.yml picks it up:
//
//   node scripts/bundle-llama.mjs win-x64     (on Windows, after scripts/vc-runtime.mjs x64)
//
// That is the Vulkan build, which also runs on the processor when there is
// no graphics card, with Microsoft's C++ runtime beside it. It goes to
// resources/llama in the package. (The Mac App Store copy ships the MLX
// engine instead: scripts/bundle-mlx.mjs.)

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const pins = JSON.parse(
  (await import('node:fs')).readFileSync(join(root, 'src/main/engine/llama/builds.json'), 'utf8'),
)
const TARGETS = {
  'win-x64': { platform: 'win32-x64', backend: 'vulkan', server: 'llama-server.exe' },
}
const name = process.argv[2]
const target = TARGETS[name]
if (!target) {
  console.error(`Name a target: ${Object.keys(TARGETS).join(' or ')}.`)
  process.exit(1)
}
const archives = pins.downloads[target.platform]?.[target.backend]
if (!archives) throw new Error(`builds.json has no ${target.backend} build for ${target.platform}.`)

const work = mkdtempSync(join(tmpdir(), 'monstarx-llama-'))
const out = join(root, 'build', 'llama', name)
rmSync(out, { recursive: true, force: true })
try {
  const unpacked = join(work, 'unpacked')
  mkdirSync(unpacked)
  for (const archive of archives) {
    const url = `https://github.com/ggml-org/llama.cpp/releases/download/${pins.tag}/${archive.name}`
    const response = await fetch(url)
    if (!response.ok) throw new Error(`${url} answered ${response.status}.`)
    const bytes = Buffer.from(await response.arrayBuffer())
    const sha256 = createHash('sha256').update(bytes).digest('hex')
    if (sha256 !== archive.sha256) throw new Error(`${archive.name} does not match its checksum.`)
    const file = join(work, archive.name)
    writeFileSync(file, bytes)
    const tar =
      process.platform === 'win32'
        ? join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe')
        : 'tar'
    execFileSync(tar, ['-xf', file, '-C', unpacked])
    console.log(`${archive.name}: checked and unpacked`)
  }
  const folder = findFolder(unpacked, target.server)
  if (!folder) throw new Error(`The build has no ${target.server}.`)
  layOutWindows(folder, out)
  writeFileSync(
    join(out, 'BUILD.txt'),
    `llama.cpp ${pins.version} (${pins.tag}), ${target.backend}\n`,
  )
  console.log(`llama.cpp ${pins.tag} for ${name} is in ${out}`)
} finally {
  rmSync(work, { recursive: true, force: true })
}

/** The folder that holds a file, searching from `folder` down. */
function findFolder(folder, file) {
  if (existsSync(join(folder, file))) return folder
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const found = findFolder(join(folder, entry.name), file)
    if (found) return found
  }
  return null
}

/**
 * llama-server and the libraries it loads: everything but the other tools
 * and their libraries. Its graphics and processor backends are loaded at run
 * time from its folder, so all of those stay.
 */
function layOutWindows(from, to) {
  mkdirSync(to, { recursive: true })
  const otherTools = /^llama-(?!server).*-impl\.dll$/i
  for (const file of readdirSync(from)) {
    const keep =
      file.toLowerCase() === 'llama-server.exe' || (/\.dll$/i.test(file) && !otherTools.test(file))
    if (keep) copyFileSync(join(from, file), join(to, file))
  }
  const runtime = join(root, 'build', 'vcruntime', 'x64')
  if (!existsSync(runtime)) throw new Error('Run node scripts/vc-runtime.mjs x64 first.')
  for (const file of readdirSync(runtime)) copyFileSync(join(runtime, file), join(to, file))
}
