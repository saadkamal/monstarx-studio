// Copies Microsoft's C++ runtime into build/vcruntime, for the Windows build
// to carry. llama.cpp's Windows builds need msvcp140.dll, vcruntime140.dll
// and vcruntime140_1.dll but do not include them, and a new Windows may not
// have them. The app puts them beside llama-server when it sets up the engine.
//
// Run it on Windows, with Visual Studio or its Build Tools installed, before
// packaging (the release workflow does):
//
//   node scripts/vc-runtime.mjs
//
// Microsoft lets apps ship these files beside their programs; they come from
// the Visual C++ redistributable folder of the newest toolset installed.

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const FILES = ['msvcp140.dll', 'vcruntime140.dll', 'vcruntime140_1.dll']
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const target = join(root, 'build', 'vcruntime')

if (process.platform !== 'win32') {
  console.error('Run this on Windows, where the Visual C++ runtime is installed.')
  process.exit(1)
}

const vswhere = join(
  process.env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)',
  'Microsoft Visual Studio',
  'Installer',
  'vswhere.exe',
)
const installation = execFileSync(
  vswhere,
  [
    '-latest',
    '-products',
    '*',
    '-requires',
    'Microsoft.VisualStudio.Component.VC.Tools.x86.x64',
    '-property',
    'installationPath',
  ],
  { encoding: 'utf8' },
).trim()
if (!installation) throw new Error('No Visual Studio with the C++ tools was found.')

// VC\Redist\MSVC\<version>\x64\Microsoft.VC145.CRT, newest version first.
const redist = join(installation, 'VC', 'Redist', 'MSVC')
const versions = readdirSync(redist)
  .filter((name) => /^\d+\.\d+\.\d+$/.test(name))
  .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
let source = null
for (const version of versions) {
  const x64 = join(redist, version, 'x64')
  const crt = existsSync(x64)
    ? readdirSync(x64).find((name) => /^Microsoft\.VC\d+\.CRT$/.test(name))
    : undefined
  if (crt && FILES.every((file) => existsSync(join(x64, crt, file)))) {
    source = join(x64, crt)
    break
  }
}
if (!source) throw new Error(`No Visual C++ runtime was found in ${redist}.`)

mkdirSync(target, { recursive: true })
for (const file of FILES) copyFileSync(join(source, file), join(target, file))
console.log(`Copied ${FILES.join(', ')} from ${source} to ${target}.`)
