// Copies Microsoft's C++ runtime into build/vcruntime/<processor>, for the
// Windows build to carry. llama.cpp's Windows builds need msvcp140.dll and
// vcruntime140.dll, and on x64 vcruntime140_1.dll, but do not include them, and
// a new Windows may not have them. The app puts them beside llama-server when
// it sets up the engine.
//
// Run it on Windows, with Visual Studio or its Build Tools installed, before
// packaging (the release workflow does). Without a name it takes the runtime
// for this computer's processor:
//
//   node scripts/vc-runtime.mjs [x64] [arm64]
//
// Microsoft lets apps ship these files beside their programs; they come from
// the Visual C++ redistributable folder of the newest toolset installed.

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const RUNTIMES = {
  x64: {
    tools: 'Microsoft.VisualStudio.Component.VC.Tools.x86.x64',
    files: ['msvcp140.dll', 'vcruntime140.dll', 'vcruntime140_1.dll'],
  },
  arm64: {
    tools: 'Microsoft.VisualStudio.Component.VC.Tools.ARM64',
    files: ['msvcp140.dll', 'vcruntime140.dll'],
  },
}
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const named = process.argv.slice(2)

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
for (const arch of named.length > 0 ? named : [process.arch]) copyRuntime(arch)

function copyRuntime(arch) {
  const runtime = RUNTIMES[arch]
  if (!runtime) throw new Error(`Name a processor: ${Object.keys(RUNTIMES).join(' or ')}.`)
  const installation = execFileSync(
    vswhere,
    ['-latest', '-products', '*', '-requires', runtime.tools, '-property', 'installationPath'],
    { encoding: 'utf8' },
  ).trim()
  if (!installation) throw new Error(`No Visual Studio with the C++ tools for ${arch} was found.`)

  // VC\Redist\MSVC\<version>\x64\Microsoft.VC145.CRT, newest version first.
  const redist = join(installation, 'VC', 'Redist', 'MSVC')
  const versions = readdirSync(redist)
    .filter((name) => /^\d+\.\d+\.\d+$/.test(name))
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
  let source = null
  for (const version of versions) {
    const folder = join(redist, version, arch)
    const crt = existsSync(folder)
      ? readdirSync(folder).find((name) => /^Microsoft\.VC\d+\.CRT$/.test(name))
      : undefined
    if (crt && runtime.files.every((file) => existsSync(join(folder, crt, file)))) {
      source = join(folder, crt)
      break
    }
  }
  if (!source) throw new Error(`No Visual C++ runtime for ${arch} was found in ${redist}.`)

  const target = join(root, 'build', 'vcruntime', arch)
  mkdirSync(target, { recursive: true })
  for (const file of runtime.files) copyFileSync(join(source, file), join(target, file))
  console.log(`Copied ${runtime.files.join(', ')} from ${source} to ${target}.`)
}
