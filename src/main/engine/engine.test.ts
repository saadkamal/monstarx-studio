import { generationParams, modelInfo } from '@shared/testing'
import { describe, expect, it } from 'vitest'
import { explainCrash, explainLoadFailure } from './diagnose'
import { isEngineEventLine, parseEngineEvent } from './events'
import { serverArguments } from './launch'
import { createLineSplitter, LogBuffer } from './lines'
import { engineKindFor } from './platform'
import { PROBE_VERSION, parseProbe } from './probe'
import { CommandError, run } from './run'

describe('line splitting', () => {
  it('joins chunks into lines, whatever the line ending', () => {
    const lines: string[] = []
    const splitter = createLineSplitter((line) => lines.push(line))
    splitter.push('first\nsec')
    splitter.push('ond\r\nprogress 10%\rprogress 20%\r\n\nlast')
    expect(lines).toEqual(['first', 'second', 'progress 10%', 'progress 20%'])
    splitter.flush()
    expect(lines.at(-1)).toBe('last')
  })

  it('keeps only the most recent log lines', () => {
    const log = new LogBuffer(3)
    for (const line of ['a', 'b', 'c', 'd', 'e']) log.push(line)
    expect(log.tail()).toEqual(['c', 'd', 'e'])
    expect(log.tail(1)).toEqual(['e'])
    log.clear()
    expect(log.tail()).toEqual([])
  })
})

describe('engine events', () => {
  it('reads the events the app acts on', () => {
    expect(parseEngineEvent('@@mxs {"event": "loading", "model": "/m"}')).toEqual({
      event: 'loading',
    })
    expect(
      parseEngineEvent(
        '@@mxs {"event": "loaded", "seconds": 11.2, "active_memory": 32000000000, "context_bytes_per_token": 20480, "images": true}',
      ),
    ).toEqual({
      event: 'loaded',
      seconds: 11.2,
      memoryBytes: 32_000_000_000,
      contextBytesPerToken: 20_480,
      acceptsImages: true,
    })
    // An engine from before images were reported reads text only.
    expect(parseEngineEvent('@@mxs {"event": "loaded", "seconds": 1}')).toMatchObject({
      acceptsImages: false,
    })
    expect(parseEngineEvent('@@mxs {"event": "load_failed", "error": "ValueError: no"}')).toEqual({
      event: 'load_failed',
      error: 'ValueError: no',
    })
    expect(parseEngineEvent('@@mxs {"event": "port_in_use", "port": 8080}')).toEqual({
      event: 'port_in_use',
    })
    expect(parseEngineEvent('@@mxs {"event": "memory", "bytes": 21474836480}')).toEqual({
      event: 'memory',
      bytes: 21_474_836_480,
    })
    expect(parseEngineEvent('@@mxs {"event": "preparing", "draft": true}')).toEqual({
      event: 'preparing',
      draft: true,
    })
    // A figure the engine could not read is no figure.
    expect(parseEngineEvent('@@mxs {"event": "memory", "bytes": null}')).toBeNull()
  })

  it('separates events from log output', () => {
    const request = '@@mxs {"event": "request", "generated_tokens": 12}'
    expect(parseEngineEvent(request)).toBeNull()
    expect(isEngineEventLine(request)).toBe(true)
    expect(parseEngineEvent('@@mxs not json')).toBeNull()
    expect(parseEngineEvent('2026-12-10 INFO Starting httpd')).toBeNull()
    expect(isEngineEventLine('2026-12-10 INFO Starting httpd')).toBe(false)
  })
})

describe('failure explanations', () => {
  it('explains failures it recognises and keeps the original text', () => {
    const unsupported = explainLoadFailure('ValueError: Model type qwen9 not supported.', [])
    expect(unsupported.message).toContain('"qwen9"')
    expect(unsupported.details).toContain('Model type qwen9 not supported')

    const memory = explainLoadFailure(null, ['RuntimeError: [metal] Insufficient Memory'])
    expect(memory.message).toContain('ran out of memory')

    const port = explainLoadFailure(
      'Port 8080 was taken by another app while the engine started.',
      [],
    )
    expect(port.message).toContain('port 8080')

    const layout = explainLoadFailure(
      'ValueError: [transpose] Received 5 axes for array with 2 dimensions',
      [],
    )
    expect(layout.message).toContain('could not read this model')
  })

  it('falls back to a general message with the log attached', () => {
    const error = explainLoadFailure(null, ['Traceback…', 'SomethingError: odd'])
    expect(error.message).toBe('The model could not be loaded.')
    expect(error.details).toContain('SomethingError: odd')
    expect(explainCrash(['Segmentation fault']).message).toBe('The engine stopped unexpectedly.')
    expect(explainCrash(['MemoryError']).message).toContain('ran out of memory')
  })
})

describe('llama.cpp failure explanations', () => {
  const at = (line: string) => [`0.00.049.095 E ${line}`]

  it('recognises what llama-server prints when a load fails', () => {
    expect(
      explainLoadFailure(
        null,
        at("llama_model_load: error loading model: unknown model architecture: 'qwen9'"),
      ).message,
    ).toContain('qwen9')
    expect(
      explainLoadFailure(
        null,
        at(
          'ggml_backend_cuda_buffer_type_alloc_buffer: allocating 9000 MiB on device 0: cudaMalloc failed: out of memory',
        ),
      ).message,
    ).toBe('This computer ran out of memory while loading the model.')
    expect(
      explainLoadFailure(
        null,
        at('ggml_vulkan: vk::Device::allocateMemory: ErrorOutOfDeviceMemory'),
      ).message,
    ).toBe('This computer ran out of memory while loading the model.')
    expect(
      explainLoadFailure(
        null,
        at(
          'mtmd_init_from_file: error: mismatch between text model (n_embd = 1024) and mmproj (n_embd = 576)',
        ),
      ).message,
    ).toContain('image file')
    expect(
      explainLoadFailure(
        null,
        at(
          'llama_adapter_lora_init_from_file_ptr: failed to apply lora adapter: model arch and LoRA arch mismatch',
        ),
      ).message,
    ).toBe('The adapter does not fit this model.')
    expect(
      explainLoadFailure(
        null,
        at("gguf_init_from_reader: invalid magic characters: 'hell', expected 'GGUF'"),
      ).message,
    ).toBe('The engine could not read this model.')
    expect(
      explainLoadFailure(
        null,
        at("gguf_init_from_file: failed to open GGUF file '/x.gguf' (No such file or directory)"),
      ).message,
    ).toBe('The model folder is missing files.')
  })
})

describe('which engine runs here', () => {
  it('is MLX on a Mac with Apple silicon and llama.cpp on Windows', () => {
    expect(engineKindFor('darwin', 'arm64')).toBe('mlx')
    expect(engineKindFor('win32', 'x64')).toBe('llama')
    expect(engineKindFor('win32', 'arm64')).toBe('llama')
    expect(engineKindFor('darwin', 'x64')).toBeNull()
    expect(engineKindFor('linux', 'x64')).toBeNull()
    expect(engineKindFor('darwin', 'arm64', 'llama')).toBe('llama')
    expect(engineKindFor('darwin', 'arm64', 'nonsense')).toBe('mlx')
  })
})

describe('engine probe', () => {
  it('reads the result line from among other output', () => {
    const output = [
      'warning: something unrelated',
      '{"python": "3.12.16", "ok": true, "mlx_lm": "0.32.3", "model_types": ["qwen3", "qwen4_moe"], "image_model_types": ["qwen4_moe"], "device": {"max_recommended_working_set_size": 40200896512}}',
    ].join('\n')
    expect(parseProbe(output)).toEqual({
      pythonVersion: '3.12.16',
      mlxLmVersion: '0.32.3',
      modelTypes: ['qwen3', 'qwen4_moe'],
      imageModelTypes: ['qwen4_moe'],
      memorySaver: false,
      memoryLimitBytes: 40_200_896_512,
      version: PROBE_VERSION,
    })
  })

  it('reports an environment without the engine', () => {
    const output =
      '{"python": "3.9.6", "ok": false, "error": "ModuleNotFoundError: No module named \'mlx\'"}'
    expect(() => parseProbe(output)).toThrow(CommandError)
    expect(() => parseProbe(output)).toThrow("No module named 'mlx'")
    expect(parseProbe('no json here')).toBeNull()
  })
})

describe('engine command line', () => {
  const api = {
    baseUrl: 'http://127.0.0.1:8080/v1',
    modelId: 'base+tuned',
    port: 8080,
    usingFallbackPort: false,
  }
  const model = modelInfo({
    path: '/models/base',
    capabilities: {
      reasoning: { canDisable: true, efforts: ['low', 'high'] },
      tools: false,
      vision: false,
    },
  })

  it('passes the model, the adapter and the defaults for other apps', () => {
    const adapter = {
      path: '/adapters/tuned',
      name: 'tuned',
      kind: 'lora',
      rank: 4,
      targetCount: 1,
      sizeBytes: 1,
      issues: [],
    }
    const params = generationParams({ reasoning: { enabled: true, effort: 'high' } })
    const args = serverArguments('/app/mlx_server.py', { model, adapter }, params, api)

    expect(args.slice(0, 5)).toEqual(['-I', '-u', '-X', 'faulthandler', '/app/mlx_server.py'])
    const value = (flag: string) => args[args.indexOf(flag) + 1]
    expect(value('--model')).toBe('/models/base')
    expect(value('--adapter-path')).toBe('/adapters/tuned')
    expect(value('--host')).toBe('127.0.0.1')
    expect(value('--port')).toBe('8080')
    expect(value('--model-id')).toBe('base+tuned')
    expect(value('--context-length')).toBe('8192')
    expect(JSON.parse(value('--chat-template-args') ?? '')).toEqual({
      enable_thinking: true,
      reasoning_effort: 'high',
    })
    expect(args).toContain('--watch-parent')
    expect(value('--thinking-budget')).toBe('0')
    expect(args).not.toContain('--compact-memory')
    expect(args).not.toContain('--prefill-step-size')

    const compact = serverArguments(
      '/app/mlx_server.py',
      { model, adapter, compactMemory: true },
      params,
      api,
    )
    expect(compact).toContain('--compact-memory')
    expect(compact).not.toContain('--memory-saver-gb')
    expect(compact).not.toContain('--memory-saver-cache')
    for (const [flag, expected] of Object.entries({
      '--adapter-path': '/adapters/tuned',
      '--context-length': '8192',
      '--prefill-step-size': '256',
      '--prompt-cache-size': '0',
      '--prompt-concurrency': '1',
      '--decode-concurrency': '1',
    })) {
      expect(compact[compact.indexOf(flag) + 1]).toBe(expected)
    }
  })

  it('starts the paged engine only for an explicitly selected compatible model', () => {
    const compatible = modelInfo({ ...model, memorySaverPresets: [15, 10, 5] })
    const ordinary = { model: compatible, adapter: null }
    for (const gb of [5, 10, 15] as const) {
      const args = serverArguments(
        '/app/server',
        { ...ordinary, memorySaverGB: gb },
        generationParams(),
        api,
        '/cache',
      )
      expect(args.slice(-6)).toEqual([
        '--memory-saver-gb',
        String(gb),
        '--memory-saver-cache',
        '/cache',
        '--prompt-cache-size',
        '0',
      ])
      expect(args).not.toContain('--compact-memory')
      expect(() =>
        serverArguments(
          '/app/server',
          { model, adapter: null, memorySaverGB: gb },
          generationParams(),
          api,
          '/cache',
        ),
      ).toThrow()
    }
    expect(serverArguments('/app/server', ordinary, generationParams(), api)).not.toContain(
      '--memory-saver-gb',
    )
  })

  it('passes a thinking limit as the default for other apps', () => {
    const params = generationParams({
      reasoning: { enabled: true, effort: 'high' },
      replyLength: 8192,
      thinkingLimit: 1024,
    })
    const args = serverArguments('/app/mlx_server.py', { model, adapter: null }, params, api)
    expect(args[args.indexOf('--thinking-budget') + 1]).toBe('1024')
  })

  it('leaves the adapter out when there is none', () => {
    const args = serverArguments(
      '/app/mlx_server.py',
      { model, adapter: null },
      generationParams(),
      api,
    )
    expect(args).not.toContain('--adapter-path')
  })
})

describe('run', () => {
  it('collects output and reports failures with it', async () => {
    const node = process.execPath
    await expect(
      run(node, ['-e', 'console.log("hello"); console.error("there")']),
    ).resolves.toContain('hello')
    const failure = run(node, ['-e', 'console.log("before the end"); process.exit(3)'])
    await expect(failure).rejects.toMatchObject({ name: 'CommandError', output: 'before the end' })
    await expect(run('/no/such/program', [])).rejects.toThrow('could not be started')
  })
})
