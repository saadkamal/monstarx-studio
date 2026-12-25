/**
 * Lays out what the agent runs on in build/agent, where electron-builder.yml
 * picks it up: the harness as one bundle, the library it resizes pictures
 * with, and the licences of everything in it, which have to travel along.
 *
 * Runs by itself after `npm run build`. From source the app uses the same
 * files in node_modules instead; see `agentHarness` in src/main/paths.ts.
 */

import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'

const HARNESS = '@earendil-works/pi-coding-agent'
/** Loaded only when a picture is read, so it is no part of the bundle. */
const PICTURES = '@silvia-odwyer/photon-node'
/** Only its command line needs these. */
const LEFT_OUT = new Set(['cli.js', 'cli-runtime.js', 'rpc-entry.js'])

const mit = (holder) => `MIT License

Copyright (c) ${holder}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`

/** The harness's packages name their licence but do not carry its text. */
const HARNESS_LICENSE = mit('2026 Earendil Inc.')
/** Packages that others carry inside their own files, so npm does not know of them. */
const INSIDE = {
  '@stablelib/base64': mit('2016 Dmitry Chestnykh'),
  'fast-sha256': `This is free and unencumbered software released into the public domain.
For more information, please refer to <http://unlicense.org>`,
  'get-tsconfig': mit('Hiroki Osame <hiroki.osame@gmail.com>'),
  mlly: mit('Pooya Parsa <pooya@pi0.io>'),
  'resolve-pkg-maps': mit('Hiroki Osame <hiroki.osame@gmail.com>'),
  'supports-color': mit('Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)'),
}

const root = resolve(import.meta.dirname, '..')
const target = join(root, 'build', 'agent')

/** Where a package is installed, as Node would find it from another. */
function find(name, from) {
  for (const folder of createRequire(join(from, 'index.js')).resolve.paths(name) ?? []) {
    try {
      const path = join(folder, name)
      return { path, info: createRequire(import.meta.url)(join(path, 'package.json')) }
    } catch {
      // not here
    }
  }
  return null
}

/** A package with everything it depends on, each once. */
function closure(name, from = root, seen = new Map()) {
  const found = find(name, from)
  if (!found) throw new Error(`${name} is not installed. Run npm ci.`)
  const id = `${name}@${found.info.version}`
  if (seen.has(id)) return seen
  seen.set(id, found)
  for (const each of Object.keys(found.info.dependencies ?? {})) closure(each, found.path, seen)
  return seen
}

async function licenceOf({ path, info }) {
  const names = await readdir(path)
  const texts = names.filter((name) => /^(licen[cs]e|copying|notice)/i.test(name)).sort()
  if (texts.length > 0) {
    return (await Promise.all(texts.map((name) => readFile(join(path, name), 'utf8')))).join('\n')
  }
  if (info.name.startsWith(`${dirname(HARNESS)}/`)) return HARNESS_LICENSE
  const licence = typeof info.license === 'string' ? info.license : info.license?.type
  if (!licence) throw new Error(`${info.name} does not say how it is licensed.`)
  const author = typeof info.author === 'string' ? info.author : info.author?.name
  if (licence === 'MIT' && author) return mit(author)
  if (licence === 'Apache-2.0' && author) {
    return `Author: ${author}\nLicence: Apache-2.0, whose text is given with other packages in this file.`
  }
  throw new Error(`${info.name} does not come with the text of its licence.`)
}

/** The packages the bundle has parts of, by the paths left in it. */
async function bundled(folder) {
  const names = new Set()
  for (const file of await readdir(folder, { recursive: true })) {
    if (!/^(?!node_modules).*\.js$/.test(file)) continue
    const code = await readFile(join(folder, file), 'utf8')
    for (const [, name] of code.matchAll(/node_modules\/((?:@[\w-][\w.-]*\/)?[\w-][\w.-]*)/g)) {
      if (name !== 'package.json') names.add(name)
    }
  }
  return names
}

const packages = [...closure(HARNESS)].sort(([a], [b]) => a.localeCompare(b))
const harness = find(HARNESS, root)
const pictures = find(PICTURES, harness.path)
const bundle = join(harness.path, 'dist', 'bundle')

await rm(target, { recursive: true, force: true })
// In a folder of its own, as electron-builder skips a node_modules at the top.
const home = join(target, 'harness')
await mkdir(home, { recursive: true })
await cp(bundle, home, {
  recursive: true,
  filter: (path) => !(dirname(path) === bundle && LEFT_OUT.has(path.slice(bundle.length + 1))),
})
await writeFile(join(home, 'package.json'), '{ "private": true, "type": "module" }\n')
const beside = join(home, 'node_modules', PICTURES)
await mkdir(beside, { recursive: true })
for (const name of ['package.json', pictures.info.main, 'photon_rs_bg.wasm']) {
  await cp(join(pictures.path, name), join(beside, name))
}

const licences = [...Object.entries(INSIDE)]
for (const [id, found] of packages) licences.push([id, await licenceOf(found)])
licences.sort(([a], [b]) => a.localeCompare(b))
const known = new Set([...Object.keys(INSIDE), ...packages.map(([, { info }]) => info.name)])
const unknown = [...(await bundled(home))].filter((name) => !known.has(name))
if (unknown.length > 0) {
  throw new Error(`Add the licences of these to INSIDE: ${unknown.join(', ')}`)
}
const line = '='.repeat(80)
const parts = licences.map(([id, text]) => `${line}\n${id}\n${line}\n\n${text.trim()}\n`)
await writeFile(
  join(target, 'LICENSES.txt'),
  `MonstarX Studio's agent includes the software below, under these licences.\n\n${parts.join('\n')}`,
)
console.log(
  `The agent's files are in build/agent, with the licences of ${licences.length} packages.`,
)
