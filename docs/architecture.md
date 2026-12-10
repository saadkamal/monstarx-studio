# Architecture

MonstarX Studio is an Electron app that runs existing open-source inference engines as separate processes. It writes no inference code of its own. Its job is everything around the engine: finding out what a model folder contains, installing an engine that can run it, and putting a chat window and an API in front of it.

## The three processes

```
┌──────────────────────┐   typed IPC    ┌──────────────────────┐   HTTP on 127.0.0.1   ┌──────────────────────┐
│      Interface       │ ─────────────▶ │       App core       │ ────────────────────▶ │        Engine        │
│  sandboxed renderer  │ ◀───────────── │  Electron main, Node │ ◀──── stdout events ── │  Python, mlx-lm      │
│  React, no network   │     events     │                      │                        │  one model in memory │
└──────────────────────┘                └──────────────────────┘                        └──────────────────────┘
                                                                                                   ▲
                                                                              other apps ──────────┘
                                                                              (OpenAI-compatible API)
```

| Process   | Code               | Responsibility                                               |
| --------- | ------------------ | ------------------------------------------------------------ |
| Interface | `src/renderer`     | Everything on screen. Holds no durable state.                |
| App core  | `src/main`         | Model inspection, engine lifecycle, chat streaming, storage. |
| Engine    | `resources/engine` | Holds the model and generates text.                          |

`src/shared` holds the types and pure functions that both the interface and the app core use. `src/preload` is the bridge between them.

## Trust boundaries

The interface renders text that a model wrote, so it is treated as untrusted:

- It runs with `sandbox: true`, `contextIsolation: true` and no Node integration.
- A content security policy (added to release builds in `electron.vite.config.mts`) allows only the app's own scripts and styles, and no network requests at all. The interface never talks to the engine directly; replies reach it as IPC events.
- The window cannot navigate. Links open in the browser.
- `src/main/ipc.ts` answers calls only from the main frame of the app's own window.
- `src/main/validate.ts` rebuilds everything the interface sends from known fields.
- `src/main/access.ts` keeps the list of folders the user picked in a system dialog. The interface can only ask the app core to inspect or load those.
- The interface cannot change the settings that run programs (`customPython`) or grant folder access (`recentModels`).

## The IPC contract

`src/shared/ipc.ts` names every channel once, with its argument and result types, in two maps: `IpcCalls` for requests and `IpcEvents` for pushes from the app core. The preload bridge and the handler table in `src/main/index.ts` are both type-checked against these maps, so a channel cannot be misspelled, forgotten or called with the wrong data.

Failures the user should see travel as data, not as rejected promises: an `AppError` has a message in plain words, a hint about what to do next, and the technical details for a bug report. Engine failures arrive in the engine state, chat failures in a stream event, and problems with a model folder as `issues` on its description.

## Inspecting a model

`src/main/models` describes a folder without loading it:

- `safetensors.ts` reads only the JSON header of a weights file: tensor names, types and shapes. Inspecting a 30 GB model costs a few kilobytes of I/O.
- `inspect.ts` combines `config.json`, the header and the chat template into a `ModelInfo`: architecture, layout (mlx-lm or mlx-vlm tensor names), quantization, size, memory fit and anything that would stop the model from running.
- `template.ts` works out what the model can do from the Jinja source of its chat template. The variables a template reads (`enable_thinking`, `reasoning_effort`, `tools`) are the switches it supports, so no per-model table is needed.
- `adapter.ts` checks an adapter against its base model: every layer the adapter changes must exist in the model and have the same width. mlx-lm loads adapter weights non-strictly, so without this check an adapter for the wrong model loads silently and does nothing.

## The engine environment

`src/main/engine/environment.ts` owns the Python environment that engines run in. By default the app manages it:

1. `uv.ts` downloads [uv](https://github.com/astral-sh/uv), pinned by version and SHA-256 checksum.
2. uv creates a virtual environment and downloads Python for it.
3. uv installs the engine build from `catalog.ts`, pinned to an exact commit.
4. `probe.ts` runs `resources/engine/probe.py` in the environment and records the engine version, the architectures it supports and the GPU memory limit.

Everything lives under the app's data folder. An `installed.json` marker is written last, so an interrupted install is detected and redone. Developers can use an existing interpreter instead; it goes through the same probe.

## Running a model

`src/main/engine/manager.ts` runs one engine process for one model. Its state is one of `idle`, `loading`, `ready` or `failed`, and every change is pushed to the interface.

The engine is `resources/engine/mlx_server.py`, a thin wrapper around `mlx_lm.server`. It:

- serves exactly one model, with its adapter, whatever model name a request sends;
- enforces a context limit by dropping the oldest turns that no longer fit;
- enforces a thinking limit: once the model has thought for its budget, a logits processor writes a short hand-over note and the end-of-thinking marker, and the model answers;
- continues the final assistant message instead of starting a new turn, which is how **Continue** carries on a reply that stopped at its length limit;
- never reports a prompt as entirely cached, so there is always a token to decode from (continuing a reply produces exactly that case);
- warms the model up during loading, so the first reply is not slow;
- prints one-line JSON events (`@@mxs {...}`) on stdout, which `events.ts` parses;
- exits when its standard input closes, so it cannot outlive the app.

Unloading kills the process. That is deliberate: it is the only way to hand all of a model's memory back to the system immediately.

When a load fails, `diagnose.ts` turns the engine's output into plain words where it recognises the failure, and always keeps the original text as details.

## Chatting

1. The interface calls `chat:start` with the conversation and the settings.
2. `src/main/chat/service.ts` posts to the engine's `/v1/chat/completions` and parses the server-sent events (`sse.ts`).
3. Each piece of text is forwarded as a `chat:event`. The interface batches these and draws once per frame.
4. The service measures time to first token and tokens per second, and reports them with the final event.

Stopping a reply aborts the HTTP request. The engine stops generating when the connection closes.

Other apps use the same engine through its OpenAI-compatible API. They get the defaults the model was loaded with.

## Languages

`src/shared/i18n` holds the text of the app in 26 languages. `t('key', values)` returns the text in the active language; the key and its `{placeholders}` are checked by the compiler against the English catalogue. The app shows one language at a time, so the active one is module state that both processes set at start-up and whenever the setting changes. The interface is keyed by language and re-mounts on a change, which is why no component subscribes to it.

Arabic sets the page direction to right to left. Spacing uses logical properties, so the layout mirrors by itself. Values dropped into right-to-left text, such as model names and numbers with units, are wrapped in Unicode isolates so they keep their own order. Each paragraph of a message is laid out in the direction of its own text, whatever the app's language.

## The first-launch step

`FirstLaunch.tsx` is shown until the user accepts the disclaimer. Settings record the version accepted (`ABOUT.disclaimerVersion`); changing that version brings the step back for everyone.

## Updates

`src/main/updates/manager.ts` is a small state machine over an update source. The real source (`electron.ts`) is electron-updater reading the project's GitHub releases. A build signed with a Developer ID downloads a new version and installs it on restart. macOS refuses to let any other build replace itself, so an unsigned build announces the update and links to the download instead. [releasing.md](releasing.md) covers signing and publishing.

## Storage

Settings are one JSON file and each chat is its own JSON file, all in the app's data folder (`src/main/store`). Writes go through a temporary file and a rename. Anything read from disk is rebuilt field by field, so an old or hand-edited file cannot break the app. Model folders are read in place and never copied.

## Testing

- **Unit tests** (`npm test`) sit next to the code they cover. They use temporary folders and hand-written safetensors headers, a stand-in HTTP server for the chat service, and a stand-in engine script for the engine manager. None of them needs Python or a model.
- **The end-to-end test** (`e2e/smoke.mjs`) drives the built app with Playwright through its main flow, with a real engine and a real model.
- **The install test** (`e2e/install.mjs`) installs the engine through the app's setup screen. It downloads a few hundred megabytes, so it is run when the install flow or the pinned engine changes.
