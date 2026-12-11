// Writes the model architectures the pinned llama.cpp build runs to
// src/main/engine/llama/architectures.json, from that build's source.
// Model inspection uses the list to say before loading when a GGUF model's
// architecture is too new for the engine. Run it whenever the pin in
// src/main/engine/llama/build.ts changes:
//
//   node scripts/llama-architectures.mjs

import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const build = await readFile(join(root, 'src/main/engine/llama/build.ts'), 'utf8')
const tag = /tag: '(b\d+)'/.exec(build)?.[1]
if (!tag) throw new Error('No llama.cpp tag found in build.ts.')

const url = `https://raw.githubusercontent.com/ggml-org/llama.cpp/${tag}/src/llama-arch.cpp`
const response = await fetch(url)
if (!response.ok) throw new Error(`${url} answered ${response.status}.`)
const source = await response.text()

// static const std::map<llm_arch, const char *> LLM_ARCH_NAMES = { { LLM_ARCH_LLAMA, "llama" }, ... };
const table = /LLM_ARCH_NAMES = \{([\s\S]*?)\n\};/.exec(source)?.[1]
if (!table) throw new Error('The architecture table was not found in llama-arch.cpp.')
const names = [...table.matchAll(/\{\s*LLM_ARCH_(\w+),\s*"([^"]+)"\s*\}/g)]
  .filter(([, constant]) => constant !== 'UNKNOWN')
  .map(([, , name]) => name)
  .sort()

const file = join(root, 'src/main/engine/llama/architectures.json')
await writeFile(file, `${JSON.stringify({ build: tag, architectures: names }, null, 2)}\n`)
console.log(`${names.length} architectures from llama.cpp ${tag} written to ${file}.`)
