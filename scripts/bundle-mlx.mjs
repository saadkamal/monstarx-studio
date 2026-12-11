// Puts the MLX engine inside the Mac App Store build, which may not download
// programs. It installs the pinned engine (MAIN_ENGINE in
// src/main/engine/catalog.ts) the way the app installs it for itself, but
// into a standalone Python that runs from wherever it is copied, and lays it
// out in build/mlx/python, where electron-builder.mas.yml picks it up:
//
//   node scripts/bundle-mlx.mjs     (on a Mac with Apple silicon)
//
// The app's bundle is read-only once signed, so what Python would write
// beside its modules is written now: every module is compiled ahead of time.
// What the engine never uses, and what could install more, is left out.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { MAIN_ENGINE } from '../src/main/engine/catalog.ts'

if (process.platform !== 'darwin' || process.arch !== 'arm64') {
  console.error('The MLX engine runs on Macs with Apple silicon: run this on one.')
  process.exit(1)
}

const root = resolve(import.meta.dirname, '..')
const uvPins = JSON.parse(readFileSync(join(root, 'src/main/engine/uv.json'), 'utf8'))
const out = join(root, 'build', 'mlx')
const python = join(out, 'python')
const pythonBinary = join(python, 'bin', 'python3')
const work = mkdtempSync(join(tmpdir(), 'monstarx-mlx-'))

try {
  const uv = await fetchUv()
  const env = {
    ...process.env,
    UV_PYTHON_INSTALL_DIR: join(work, 'pythons'),
    UV_CACHE_DIR: join(work, 'cache'),
    UV_NO_CONFIG: '1',
    ...MAIN_ENGINE.buildEnv,
  }

  // A standalone build of Python, which finds its library from where it is.
  execFileSync(uv, ['python', 'install', MAIN_ENGINE.python], { env, stdio: 'inherit' })
  const installed = readdirSync(join(work, 'pythons')).find(
    (name) => name.startsWith(`cpython-${MAIN_ENGINE.python}.`) && name.includes('aarch64'),
  )
  if (!installed) throw new Error(`uv installed no Python ${MAIN_ENGINE.python}.`)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  execFileSync('ditto', [join(work, 'pythons', installed), python])

  // The engine goes into that Python's own packages, so it runs isolated (-I),
  // as the app starts it.
  execFileSync(
    uv,
    [
      'pip',
      'install',
      '--python',
      pythonBinary,
      '--break-system-packages',
      MAIN_ENGINE.requirement,
    ],
    { env, stdio: 'inherit' },
  )
  const packages = execFileSync(uv, ['pip', 'freeze', '--python', pythonBinary], {
    env,
    encoding: 'utf8',
  })

  prune()

  // Compiled now: Python could not save compiled modules in a signed bundle.
  execFileSync(
    pythonBinary,
    ['-I', '-m', 'compileall', '-q', '-j', '0', '--invalidation-mode', 'unchecked-hash', python],
    { stdio: 'inherit' },
  )

  // It has to answer as the app asks it to.
  const probe = JSON.parse(
    execFileSync(pythonBinary, ['-I', join(root, 'resources', 'engine', 'probe.py')], {
      encoding: 'utf8',
    }),
  )
  if (probe.ok !== true) throw new Error(`The bundled engine does not work: ${probe.error}`)
  writeFileSync(
    join(out, 'BUILD.txt'),
    [
      `Python ${probe.python}, MLX ${probe.mlx}, mlx-lm ${probe.mlx_lm} (${MAIN_ENGINE.id})`,
      '',
      packages.trim(),
      '',
    ].join('\n'),
  )
  const size = execFileSync('du', ['-sh', python], { encoding: 'utf8' }).split('\t')[0]
  console.log(`MLX engine: Python ${probe.python}, mlx-lm ${probe.mlx_lm}, ${size} in ${python}`)
} finally {
  rmSync(work, { recursive: true, force: true })
}

/** uv, checked against the checksum the app pins for it. */
async function fetchUv() {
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

/** Leaves out what the engine never uses: tests, the Tk GUI, headers, and the tools that install. */
function prune() {
  const lib = join(python, 'lib', `python${MAIN_ENGINE.python}`)
  const unused = [
    join(python, 'include'),
    join(python, 'share'),
    join(lib, 'test'),
    join(lib, 'idlelib'),
    join(lib, 'tkinter'),
    join(lib, 'turtledemo'),
    join(lib, 'ensurepip'),
    join(lib, 'site-packages', 'pip'),
  ]
  for (const path of unused) rmSync(path, { recursive: true, force: true })
  for (const name of readdirSync(join(lib, 'site-packages'))) {
    if (/^pip-.*\.dist-info$/.test(name)) {
      rmSync(join(lib, 'site-packages', name), { recursive: true, force: true })
    }
  }
  for (const name of readdirSync(join(lib, 'lib-dynload'))) {
    if (name.startsWith('_tkinter')) rmSync(join(lib, 'lib-dynload', name), { force: true })
  }
  for (const name of readdirSync(join(python, 'lib'))) {
    if (/^(tcl|tk|itcl|thread|libtcl|libtk)/.test(name)) {
      rmSync(join(python, 'lib', name), { recursive: true, force: true })
    }
  }
  for (const name of readdirSync(join(python, 'bin'))) {
    if (!/^python3(\.\d+)?$/.test(name)) rmSync(join(python, 'bin', name), { force: true })
  }
}
