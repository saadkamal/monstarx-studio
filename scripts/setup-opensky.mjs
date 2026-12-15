// Optional, source-only installation. No npm lifecycle hooks or elevated access.
// Run with "node scripts/setup-opensky.mjs minicpm" or substitute "whisper".
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createReadStream, existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

const mini = process.argv[2] === 'minicpm'
if (!mini && process.argv[2] !== 'whisper') throw Error('Choose minicpm or whisper.')
const small = !mini && process.argv.includes('--small')
const root = join(homedir(), '.monstarx-studio', 'opensky', mini ? 'minicpm-v1' : 'whisper-v1')
const target = mini ? 'llama-omni-server' : 'whisper-server'
const archive = mini
  ? [
      'OpenBMB/llama.cpp-omni',
      'a64932ec615e1463158129feaf2f0752d0c07a2e',
      '67ec8aa59fbdf96cd016f44accb2074ddc3194d813ff1b4731a4dc06ab9655de',
    ]
  : [
      'ggml-org/whisper.cpp',
      '96ec4d9823e9d0211944172da35f9f29134af990',
      '4d46e659151f31535b3947e322a58b0c604d3cbe93dfb284294e989a19d25ad7',
    ]
const hub = mini
  ? 'https://huggingface.co/openbmb/MiniCPM-o-4_5-gguf/resolve/47eeee5b877167846601d816a192f9a2ee62fc25/'
  : 'https://huggingface.co/ggerganov/whisper.cpp/resolve/5359861c739e955e79d9a303bcbc70fb988958b1/'
const files = mini
  ? [
      [
        'MiniCPM-o-4_5-Q4_K_M.gguf',
        '1237a97ee081b8abebc47aa7dad565701e8f5f904cdc92f6723ac4281bbc0932',
      ],
      [
        'audio/MiniCPM-o-4_5-audio-F16.gguf',
        'd5b188ac7feaf98e17175c3f9bd14bf269301bfd187439fdaa3e3a494fc32ef7',
      ],
      [
        'vision/MiniCPM-o-4_5-vision-F16.gguf',
        '1453678cc4e4fe18de241952962e234f265cb8dda780773526103ab8ba82f421',
      ],
      [
        'tts/MiniCPM-o-4_5-projector-F16.gguf',
        '4b1b5b377358a5e594a304ff6ea5d52df606a9ba7d886c4299d232f0c67dd1fd',
      ],
    ]
  : small
    ? [['ggml-small.bin', '1be3a9b2063867b937e64e2ec7483364a79917e157fa98c5d94b5c1fffea987b']]
    : [['ggml-base.bin', '60ed5bc3dd14eea856493d334349b405782ddcaf0028d4b5df4088345fba2efe']]

function run(cmd, args) {
  execFileSync(cmd, args, { stdio: 'inherit', windowsHide: true })
}
async function digest(file) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(file)) hash.update(chunk)
  return hash.digest('hex')
}
async function fetchVerified(url, file, sha) {
  await mkdir(dirname(file), { recursive: true, mode: 0o700 })
  if (existsSync(file) && (await digest(file)) === sha) return
  const partial = `${file}.part`
  console.log('Downloading', file)
  run('curl', [
    '--disable',
    '--proto',
    '=https',
    '--proto-redir',
    '=https',
    '-fL',
    '--retry',
    '3',
    '-C',
    '-',
    '-o',
    partial,
    url,
  ])
  if ((await digest(partial)) !== sha) {
    await rm(partial)
    throw Error(`SHA-256 mismatch for ${file}`)
  }
  await rename(partial, file)
}

// The pinned omni server ignores --host. Strip its file-based HTTP API, reject
// browser origins and bind only to IPv4 loopback. The health marker lets Opensky
// refuse an unmodified server before it opens a mic or sends a single image.
async function restrictServer(source) {
  const file = join(source, mini ? 'tools/server/server-omni.cpp' : 'examples/server/server.cpp')
  let text = await readFile(file, 'utf8')
  function replace(pattern, value) {
    if (!text.match(pattern)) throw Error('Unexpected server source. Refusing to build.')
    text = text.replace(pattern, value)
  }
  if (mini) {
    replace(
      / {4}\/\/ POST \/v1\/stream\/omni_init[\s\S]*? {4}svr\.WebSocket\("\/backend", \[&\]\(const httplib::Request &, httplib::ws::WebSocket & ws\) \{/,
      '    svr.WebSocket("/backend", [&](const httplib::Request & req, httplib::ws::WebSocket & ws) {\n        if (req.has_header("Origin")) return;',
    )
    replace(
      / {4}svr\.Post\("\/sessions\/[\s\S]*?svr\.listen\("0\.0\.0\.0", params.port\);/,
      '    if (!svr.listen("127.0.0.1", params.port)) return 1;',
    )
    replace(/\{"engine", "comni"\}/g, '{"engine", "comni"}, {"opensky_local", true}')
    // A normal session keeps weights hot. In Memory Saver the final disconnect
    // returns the model and its caches while the server can accept a new client.
    const wsFile = join(source, 'tools/server/ws_handler.cpp')
    const ws = await readFile(wsFile, 'utf8')
    const boundary =
      '        session_mgr.close(session_id);\n    }\n\n    for (const auto & path : retained_media_files)'
    if (!ws.includes(boundary)) throw Error('Missing session cleanup hook.')
    await writeFile(
      wsFile,
      ws.replace(
        boundary,
        boundary.replace(
          'session_mgr.close(session_id);',
          'session_mgr.close(session_id);\n        if (shared_octx == octx && std::getenv("MXS_RELEASE_ON_CLOSE")) {\n            omni_free(shared_octx);\n            shared_octx = nullptr;\n        }',
        ),
      ),
    )
  } else {
    replace(
      / {4}svr->Post\(sparams.request_path \+ "\/load"[\s\S]*? {4}svr->Get\(sparams.request_path \+ "\/health"/,
      '    svr->Get(sparams.request_path + "/health"',
    )
    replace(
      /svr->Post\(sparams.request_path \+ sparams.inference_path, \[&\]\(const Request &req, Response &res\)\{/,
      '$&\n        if (req.has_header("Origin")) { res.status = 403; return; }',
    )
  }
  await writeFile(file, text)
}

await mkdir(root, { recursive: true, mode: 0o700 })
const lock = join(root, 'setup.lock')
await mkdir(lock)
let work
try {
  const tar = join(root, 'source.tar.gz')
  await fetchVerified(
    `https://codeload.github.com/${archive[0]}/tar.gz/${archive[1]}`,
    tar,
    archive[2],
  )
  work = await mkdtemp(join(root, 'build-'))
  const source = join(work, 'source')
  const bin = join(work, 'build')
  await mkdir(source)
  run('tar', ['-xzf', tar, '--strip-components=1', '-C', source])
  await restrictServer(source)
  run('cmake', [
    '-S',
    source,
    '-B',
    bin,
    '-DCMAKE_BUILD_TYPE=Release',
    '-DBUILD_SHARED_LIBS=OFF',
    ...(mini
      ? ['-DLLAMA_CURL=OFF', '-DGGML_NATIVE=ON']
      : ['-DWHISPER_BUILD_TESTS=OFF', '-DWHISPER_BUILD_SERVER=ON']),
  ])
  run('cmake', ['--build', bin, '--config', 'Release', '--target', target, '--parallel', '4'])
  const exe = target + (process.platform === 'win32' ? '.exe' : '')
  const binary = [join(bin, 'bin', exe), join(bin, 'bin', 'Release', exe)].find((f) =>
    existsSync(f),
  )
  if (!binary) throw Error('Server executable missing after build.')
  for (const [name, sha] of files) await fetchVerified(hub + name, join(root, 'models', name), sha)
  if (mini) {
    const voice = 'tools/omni/assets/default_ref_audio/default_ref_audio.wav'
    await mkdir(dirname(join(root, voice)), { recursive: true })
    await rename(join(source, voice), join(root, voice))
  }
  await rename(binary, join(root, exe))
  if (!mini) {
    // Commit the selection only after the verified weights and server are installed.
    const marker = join(root, 'use-small')
    if (small) await writeFile(marker, '')
    else await rm(marker, { force: true })
  }
  console.log('Installed in', root)
} finally {
  await rm(lock, { recursive: true, force: true })
  if (work) await rm(work, { recursive: true, force: true })
}
