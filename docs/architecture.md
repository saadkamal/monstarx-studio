# Architecture

MonstarX Studio is an Electron app that runs existing open-source inference engines as separate processes. It writes no inference code of its own. Its job is everything around the engine: finding out what a model contains, installing an engine that can run it, and putting a chat window and an API in front of it.

A Mac with Apple silicon runs models with [mlx-lm](https://github.com/ml-explore/mlx-lm), from model folders. Windows runs them with [llama.cpp](https://github.com/ggml-org/llama.cpp), from GGUF files. `engine/platform.ts` picks the engine for the computer, and the rest of the app sees one interface whichever it is. `MONSTARX_STUDIO_ENGINE=llama` runs llama.cpp on a Mac, for development.

## The three processes

```
┌──────────────────────┐   typed IPC    ┌──────────────────────┐   HTTP on 127.0.0.1   ┌──────────────────────┐
│      Interface       │ ─────────────▶ │       App core       │ ────────────────────▶ │        Engine        │
│  sandboxed renderer  │ ◀───────────── │  Electron main, Node │ ◀──── stdout events ── │  Python, mlx-lm      │
│  React, no network   │     events     │                      │                        │  or llama.cpp        │
│                      │                │                      │                        │  one model in memory │
└──────────────────────┘                └──────────────────────┘                        └──────────────────────┘
                                                                                                   ▲
                                                                              other apps ──────────┘
                                                                              (OpenAI-compatible API)
```

| Process   | Code                             | Responsibility                                               |
| --------- | -------------------------------- | ------------------------------------------------------------ |
| Interface | `src/renderer`                   | Everything on screen. Holds no durable state.                |
| App core  | `src/main`                       | Model inspection, engine lifecycle, chat streaming, storage. |
| Engine    | `resources/engine`, or llama.cpp | Holds the model and generates text.                          |

An agent chat adds a fourth, the agent's own process, described under [Agent chats](#agent-chats).

`src/shared` holds the types and pure functions that both the interface and the app core use. `src/preload` is the bridge between them.

## Trust boundaries

The interface renders text that a model wrote, so it is treated as untrusted:

- It runs with `sandbox: true`, `contextIsolation: true` and no Node integration.
- A content security policy (added to release builds in `electron.vite.config.mts`) allows only the app's own scripts and styles, and no network requests at all. The interface never talks to the engine directly; replies reach it as IPC events.
- The window cannot navigate. Links open in the browser.
- `src/main/ipc.ts` answers calls only from the main frame of the app's own window.
- `src/main/validate.ts` rebuilds everything the interface sends from known fields. An image in a message must be a `data:` URL in a format the engines read: given a web address, the engine would fetch it itself.
- Attached files are parsed in the interface, inside the sandbox, so a hostile document meets parsers that cannot reach the computer (see [Attachments](#attachments)).
- `src/main/access.ts` keeps the list of folders the user picked in a system dialog. The interface can only ask the app core to inspect or load those.
- `src/main/sandbox.ts` keeps those picks reachable in the Mac App Store copy, which runs in Apple's sandbox: the system lets it open what the user picked only until it quits, so each pick is saved with a security-scoped bookmark and opened again at the next launch.
- The interface cannot change the settings that run programs (`customPython`) or grant folder access (`recentModels`).

## The IPC contract

`src/shared/ipc.ts` names every channel once, with its argument and result types, in two maps: `IpcCalls` for requests and `IpcEvents` for pushes from the app core. The preload bridge and the handler table in `src/main/index.ts` are both type-checked against these maps, so a channel cannot be misspelled, forgotten or called with the wrong data.

Failures the user should see travel as data, not as rejected promises: an `AppError` has a message in plain words, a hint about what to do next, and the technical details for a bug report. Engine failures arrive in the engine state, chat failures in a stream event, and problems with a model folder as `issues` on its description.

## Inspecting a model

`src/main/models` describes a folder without loading it:

- `safetensors.ts` reads only the JSON header of a weights file: tensor names, types and shapes. Inspecting a 30 GB model costs a few kilobytes of I/O.
- `inspect.ts` combines `config.json`, the header and the chat template into a `ModelInfo`: architecture, layout (mlx-lm or mlx-vlm tensor names), quantization, size, memory fit and anything that would stop the model from running.
- `template.ts` works out what the model can do from the Jinja source of its chat template. The variables a template reads (`enable_thinking`, `reasoning_effort`, `tools`) are the switches it supports, so no per-model table is needed. On a Mac, a model has tools only if its template writes calls in a format that `mlx_server.py` reads.
- `adapter.ts` checks an adapter against its base model: every layer the adapter changes must exist in the model and have the same width. mlx-lm loads adapter weights non-strictly, so without this check an adapter for the wrong model loads silently and does nothing.

A GGUF model is a file, or the first of the files a large model is split into. `gguf.ts` reads the file's header: the key/value metadata llama.cpp's converter writes ahead of the weights. It steps over the tokenizer's vocabulary rather than keeping it, so describing a 20 GB model reads a few megabytes. `inspect-gguf.ts` turns the header into the same `ModelInfo`: the architecture, the quantization by the name people know (`Q4_K_M`, taken from the file name when it has one, since that is where dynamic quantizations such as `UD-Q4_K_XL` are named), the context length, and the capabilities from the chat template, read by `template.ts` as for MLX. It also checks:

- that every part of a split model is beside the first;
- that the file is a model, and not an adapter or an image encoder (`general.type`);
- that the pinned llama.cpp build knows the architecture, from `engine/llama/architectures.json`, which `scripts/llama-architectures.mjs` writes from that build's source.

A model reads images when an image encoder, an `mmproj` file, sits in its folder; `findProjector` picks one by its header, preferring full precision. A GGUF adapter is a LoRA adapter in GGUF form, and its header names the architecture it was made for, which is checked against the model's.

How a model fits in memory differs too. MLX uses a Mac's unified memory. llama.cpp puts as much of a model as fits on the graphics card and the rest in system memory, where the processor runs it, more slowly. So a GGUF model can be `partial`: larger than the card, smaller than the card and the system memory it can spill into. Without a graphics card the limit is the system's own memory.

## The engine environment on a Mac

`src/main/engine/environment.ts` owns the Python environment that engines run in. By default the app manages it:

1. `uv.ts` downloads [uv](https://github.com/astral-sh/uv), pinned by version and SHA-256 checksum.
2. uv creates a virtual environment and downloads Python for it.
3. uv installs the engine build from `catalog.ts`, pinned to an exact commit.
4. `probe.ts` runs `resources/engine/probe.py` in the environment and records the engine version, the architectures it supports and the GPU memory limit.

Everything lives under the app's data folder. An `installed.json` marker is written last, so an interrupted install is detected and redone. Developers can use an existing interpreter instead; it goes through the same probe.

### Several engines

New architectures often arrive in mlx-lm pull requests before a release, and two pull requests are not always in one build. So `catalog.ts` names a main engine and, in `EXTRA_ENGINES`, others that each run a few architectures the main one cannot, such as Inkling 2. `engines.ts` holds them all:

- The setup screen installs the main engine. An extra engine is installed the first time a model that needs it loads, into its own folder under `environments`, sharing uv and Python with the main one.
- `forArchitecture()` picks the engine for a model: the main engine whenever it supports the architecture, otherwise the extra engine listed for it.
- For model inspection, an architecture whose engine is not installed yet counts as installable rather than unsupported. The model card says the engine is set up on the first load.

## llama.cpp on Windows

`src/main/engine/llama` runs llama.cpp's `llama-server`.

**The build.** `build.ts` pins one llama.cpp release and, for each kind of graphics card, the archives that make it up, with their sizes and SHA-256 checksums. llama.cpp publishes a build per graphics API. `backend.ts` chooses one before anything is downloaded, from the graphics cards Chromium reports:

- **CUDA** for an NVIDIA card from the Turing generation on, whose driver is new enough. It needs NVIDIA's CUDA libraries, a second archive, so it is the largest download.
- **Vulkan** for other NVIDIA cards, and for AMD and Intel cards.
- **The processor build** otherwise, and on Windows on ARM.

Settings can name a build instead. On ARM that includes the **OpenCL** build for the Adreno graphics of a Snapdragon. Such a PC has one memory for its processor and its graphics chip, so a model's fit counts that memory once.

**Setting it up.** `environment.ts` downloads the chosen build, checks each archive against its checksum and unpacks it with the `tar` that comes with Windows.

- **Checking the card.** `llama-server --list-devices` then says which graphics cards the build can use. A graphics build that finds none, such as CUDA with a driver too old for it, gives way to the next build, down to the processor build, which always runs.
- **The C++ runtime.** llama.cpp's Windows builds need Microsoft's C++ runtime DLLs, which they do not include and a new Windows may not have. The Windows builds of the app carry them for their processor (`scripts/vc-runtime.mjs`), and setup puts them beside `llama-server.exe`, where Windows looks first.
- **Upgrades.** A build from an earlier version of the app is replaced by this version's at start-up, without asking again.

**Starting it.** `launch.ts` starts `llama-server` for one model:

- **A private port.** It listens on a port no one else is told, with a random key it reads from its environment, so the key never shows in a list of processes. No other program or web page on the computer can use it directly.
- **A clean environment.** The `LLAMA_*` and `GGML_*` variables a developer may have set are left out, and llama.cpp's own settings folder points at an empty one, so neither changes how it runs.
- **Memory.** At log verbosity 4 llama.cpp prints every buffer it allocates while loading: the weights, the cache that holds the context, and working buffers, per device. `log.ts` adds them up. That is the memory the model takes, and since nothing grows afterwards, it is measured once.
- **Isolation.** Node starts child processes on Windows in a job that ends them when the app ends, so a crashed app leaves no model holding memory.

**The app's API in front of it.** Once the model has loaded, `front.ts` opens the app's API on the port the app chose. It serves the same API as the MLX engine: one model, whatever name a request asks for, with the app's extensions turned into llama.cpp's own fields.

- **`context_length`.** The front counts the conversation with llama-server's own count, which includes images. It leaves out the oldest turns that no longer fit, as `mlx_server.py` does, and caps the reply.
- **`thinking_budget`.** It becomes llama.cpp's own thinking budget, with the same hand-over note. The default the model loaded with is kept by the front rather than by llama-server, where a request could not turn it off.
- **`continue_last_message`.** llama.cpp always continues a final assistant message, so it is dropped.
- **Progress.** While llama.cpp reads a long prompt, the front turns its progress reports into the `: keepalive done/total` comments mlx-lm sends.
- **Errors.** llama.cpp's refusal of a conversation too long for the context comes back in the MLX engine's words, which the chat service recognises.

The chat window, other apps and other computers through sharing all go through the front and get the same behaviour.

llama.cpp sets the context aside as a model loads, where MLX grows it as a chat does. So a ready llama.cpp model reports its `contextSize`, and the model panel offers a reload when a longer context is chosen. A shorter one takes effect at once.

## Running a model

`src/main/engine/manager.ts` runs one engine process for one model. Its state is one of `idle`, `loading`, `ready` or `failed`, and every change is pushed to the interface. A load is given the engine to use. When that engine installs on demand and is missing, the manager installs it first and reports each step in the `loading` state. Unloading during the install cancels the load, and the install still finishes for next time.

The engine is started by a launcher (`launch.ts`), the one part that differs between engines: `MlxLauncher` runs `mlx_server.py`, and `LlamaLauncher` runs `llama-server` with the front. Each turns what its engine prints into the same events, so the manager's lifecycle is the same for both.

On a Mac the engine is `resources/engine/mlx_server.py`, a thin wrapper around `mlx_lm.server`. It:

- serves exactly one model, with its adapter, whatever model name a request sends;
- enforces a context limit by dropping the oldest turns that no longer fit;
- refuses such a conversation instead when a request has `keep_all_turns`, for agents;
- reads the tool calls of gpt-oss and Inkling 2, which mlx-lm cannot yet, and keeps Muse Glimmer's text arguments as they are. A call it cannot read, or that the length limit cut off, arrives as text. While a call is written, it sends the comment `: tool-call <tokens so far>` every two seconds, since the call itself arrives only when it is complete;
- enforces a thinking limit: once the model has thought for its budget, a logits processor writes a short hand-over note and the end-of-thinking marker, and the model answers;
- continues the final assistant message instead of starting a new turn, which is how **Continue** carries on a reply that stopped at its length limit. It runs mlx-lm's own tokenizing path with a tokenizer whose chat template continues the message, so images work as they do in a new reply, and it keeps the space a continuation starts with, which a detokenizer otherwise drops at the start of every reply;
- never reports a prompt as entirely cached, so there is always a token to decode from (continuing a reply produces exactly that case);
- warms up a fully loaded model during loading;
- prints one-line JSON events (`@@mxs {...}`) on stdout, which `events.ts` parses. The `loaded` event says whether the model reads images: mlx-lm gives a model an image processor when its code and its files include one;
- reports the memory it takes, in a `memory` event, whenever that changes noticeably. The figure is the process's physical footprint, which `proc_pid_rusage` gives in under a microsecond: the number Activity Monitor shows. The resident size that `ps` reports leaves out the GPU buffers MLX keeps a model in, and with them about half of what a small model takes;
- exits when its standard input closes, so it cannot outlive the app.

Unloading kills the process. That is deliberate: it is the only way to hand all of a model's memory back to the system immediately.

When a load fails, `diagnose.ts` turns the engine's output into plain words where it recognises the failure, and always keeps the original text as details.

### Memory Saver for local models

Studio saves the mode per model and applies it on load or reload. **Smaller batches** keeps the full weights and context window, including when an adapter is attached. It can reduce temporary memory at the cost of throughput. Only the 5, 10 and 15 GB presets change which models Studio expects to fit.

- [MLX](../src/main/engine/launch.ts) processes prompts in steps of 256 tokens, limits prefill and decoding to one request each and disables reuse of previous prompts. [The server](../resources/engine/mlx_server.py) limits retained unused buffers to 32 MiB.
- [llama.cpp](../src/main/engine/llama/launch.ts) limits physical batches to 128 tokens. The logical batch size, context length and KV cache precision stay unchanged.

### The 5, 10 and 15 GB presets on Apple silicon

A mixture-of-experts model spends 85 to 97% of its weights on experts, and each token uses a few of them in each layer. The presets keep the other weights in memory, give the experts what is left of the target, and read the rest from the downloaded safetensors files. There is no second copy and nothing is converted, so the weights are the model's own.

- **Which models.** [Model inspection](../src/main/models/experts.ts) finds the experts by the names mlx-lm gives them, from the file headers alone. It offers a preset when the other weights, 3% of the experts and working memory fit in it. The 15 GB preset also has to save memory over the fully loaded model, and to be within what macOS lets a model use.
- **Loading.** [`experts.py`](../resources/engine/memory_saver/experts.py) lets mlx-lm load the model without reading its weights, and traces each expert array back to its place in a file by identity. It then replaces every layer's expert module. It depends on mlx-lm's shared expert layers and not on an architecture. An architecture with its own expert layers is refused when it loads.
- **The cache.** Layers whose experts have the same shapes share one block of memory that the CPU fills and the GPU reads. The least used experts, counting recent use more, make room for new ones. Each kind of weight has a block of its own, because MLX copies interleaved weights before it multiplies a sorted batch. [`pager.cpp`](../native/memory-saver/pager.cpp) reads whole pages with several threads and leaves nothing in the file cache.
- **Reading ahead.** A layer changes its input only a little, so the next layer's router mostly picks the same experts for this layer's input as it will for its own. While the GPU runs a layer, the pager starts to read up to four experts that the next one will probably need. A wrong guess costs some reading and changes nothing else, and what has not been read of it is called off.
- **Drafts.** Reading experts for several tokens at once takes less time than reading them for one token after the other. For the models in [`drafts.json`](../resources/engine/memory_saver/drafts.json), a small model guesses the next tokens and the large one checks them all in one pass. Every token is the large model's own choice, so a wrong guess only costs time. [`draft.py`](../resources/engine/memory_saver/draft.py) runs the DFlash and DFlash2 formats and picks how many guesses are worth checking. After a wrong one, [`targets.py`](../resources/engine/memory_saver/targets.py) takes the model's cache back to the last right one, in the way each architecture needs. The draft downloads when a preset is first used, pinned to a commit and checked by SHA-256.
- **Prompts** can use more experts than fit. Each layer then takes the experts in groups, the ones in memory first, so it reads none of them twice in one step.
- **The budget.** At load, two prompt steps measure what a step and each token of context take. Each request sets that aside and gives the experts the rest. Some kinds of attention need more for a step as the context grows, so every step's real use corrects the estimate, and a long chat gets smaller steps. The experts stay in memory for five minutes after a reply, for a next message, or until macOS reports memory pressure. During a reply, memory pressure or a chat that outgrows the target shrinks the cache. New pages take the place of the memory given back, so macOS frees it at once and counts it right. The weights of an image encoder are read when a message has an image.
- **Long chats.** A chat can grow until the smallest useful share of experts no longer fits beside it. That length limits the context like the model's own setting: the oldest messages are left out first, and a message that is too long by itself gets an error that says so.
- **Follow-up messages** carry on from the last chat's cache, which [`chat.py`](../resources/engine/memory_saver/chat.py) keeps in place of mlx-lm's store of several. Templates leave a reply's thinking out of the next prompt, and caches such as linear attention's cannot be cut back. So their state is noted where the reply starts, and restored for the next message.

The bytes are the same, but MLX can pick another routine for a smaller batch of experts and round differently. The difference is about as large as when the full model reads the same prompt in other steps.

**Qwen4** has a [runtime of its own](../resources/engine/memory_saver/runtime.py) on the same cache. It also keeps 11.5 GB of lookup tables on the SSD. The 10 and 15 GB presets keep its image encoder in memory and limit each image to 409,600 pixels. Replies to images decode one token at a time, because undoing a wrong proposal would also need to restore the image positions. The 5 GB preset reads text only. [Benchmark of version 0.5.1](benchmarks/qwen4-memory-saver.md)

**Models without experts** need all their weights for every token. Reading an 18 GB one from the SSD gave less than one token a second at 10 GB on an M3 Max, so Studio does not offer it.

`scripts/check-memory-saver.py` compares each listed mixture-of-experts model with and without the presets. It fills the real tensor shapes of the first layers with random numbers, and checks every expert layer, a prompt, a reply and a follow-up message. `scripts/check-drafts.py` runs a tiny model of each kind that has a draft, and checks that a reply with guesses, right and wrong ones, is the reply without them.

## The models folder and the download list

`src/main/library` handles the models the app downloads and the folder they live in.

- **The list** is data, in `catalog.json`: 30 models from Hugging Face. Each has an MLX build for a Mac and a GGUF build for Windows, each pinned to a commit. A computer is offered the builds its engine runs.
  - Every MLX build was checked to load in its engine with `scripts/check-models.py`, which reads the model's config, tokenizer and weight headers rather than its weights.
  - A GGUF build names its files, a quantization chosen to match the MLX build, with their SHA-256 checksums, and the image encoder for a model that reads images. Its architecture must be one the pinned llama.cpp build knows, which a unit test checks.
  - `catalog.ts` reads the file strictly, and a malformed entry stops the app at start-up instead of failing later.
- **Downloads** (`download.ts`) fetch the files the engine reads, and only those. For MLX, that is the files mlx-lm reads: no Python code, nothing below the top folder. For GGUF, it is the files the list names. A download starts with a manifest of the pinned file list, with the SHA-256 or Git hash Hugging Face publishes for each file. Three files download at a time. A large file that stops part-way continues with a range request. Network trouble is retried with growing waits, and a file whose checksum does not match is fetched again.
- **The library** (`library.ts`) runs downloads one at a time and checks free disk space first. A download stays in the hidden `.downloads` folder until every file has passed its check; only then is it renamed into the models folder, so that folder never holds half a model. Quitting leaves a download where it is, and the next start shows it as paused. The library also lists every model it finds in the models folder, one level deep, however it got there: MLX folders on a Mac, and GGUF files on Windows, LM Studio's `publisher/model/file.gguf` layout included.

Models in the models folder can be opened and deleted from the interface, like folders picked in a dialog. The interface never sends a path to download to: it names an entry in the list, and the app core decides where the files go.

## Chatting

OpenRouter is an independent destination in the desktop chat UI. The sandboxed renderer supplies a model ID and a new stream ID for each reply. The main process owns the credential and sends hosted requests only to the fixed OpenRouter HTTPS API. It validates the key, lists models from the account-filtered catalogue and narrows generation parameters to the model’s advertised support. The key is persisted in a separate encrypted file. Opening a hosted chat leaves the local engine and its API available.

A comparison stores one user message and two labelled assistant messages per turn. The local model and adapter identities are pinned. Each request is built from the shared user turns and that model’s past answers. Deltas, errors, cancellations and usage are associated with a stream ID before either request starts. Saved comparisons use the same chat store as local chats, with serialized writes so simultaneous completions preserve both answers.

1. The interface calls `chat:start` with the conversation and the settings.
2. `src/main/chat/service.ts` posts to the engine's `/v1/chat/completions` and parses the server-sent events (`sse.ts`).
3. Each piece of text is forwarded as a `chat:event`. The interface batches these and draws once per frame.
4. The service measures time to first token and tokens per second, and reports them with the final event.

Stopping a reply aborts the HTTP request. The engine stops generating when the connection closes.

Other apps use the same engine through its OpenAI-compatible API. They get the defaults the model was loaded with.

## Agent chats

In an agent chat (`chat.agent` holds its folder and mode) the model works through tools: it reads and changes files, runs commands and uses connectors, over as many turns as the job takes. `src/main/agent` has all of it.

```
Interface ──agent:start──▶ AgentService ──fork──▶ agent process ──HTTP──▶ engine, server or OpenRouter
          ◀──chat:event──   (app core)  ◀─events─ harness + tools ─spawn─▶ commands (sandboxed on a Mac)
```

**The process.** `service.ts` gives a chat a process of its own (`launch.ts`, an Electron utility process running `process.ts`), so a command that hangs or a crash in it touches neither the app nor the chat. The process keeps the conversation open between messages. It ends after ten minutes without one, when another chat needs the memory, or four seconds after a stop it ignored. Quitting ends its commands first, and waits up to three seconds for what they changed to be noted. `protocol.ts` lists every message between the two sides.

**The harness.** The loop that calls the model, runs its tools, retries, and shortens a long conversation is an open-source agent harness, as its tools for reading, editing and commands are ones many models know. It is a development dependency that ships as a resource beside the app: `scripts/bundle-agent.mjs` lays out its bundle and the licences of everything in it, and `runner.ts` loads it only when an agent starts. `runner.ts` is the only file that knows how it works. It is given no settings from the folder, no keys through files, and none of its own network features.

**Tools** (`tools.ts`). Each of the harness's tools is wrapped, and the app adds its own for listing, searching, moving, deleting and exact sums, which small models get wrong. Tools run one at a time. Every path goes through `guard.ts`, which resolves links and refuses what leads out of the folder and any change to Git's own files, or to a folder Git could take for a repository. A path that was fine when it was checked could lead elsewhere a moment later, if a program swaps a folder for a link. So on a Mac, `inside.ts` goes into the file's folder first, checks where it has arrived, and opens the file by its bare name without following links. An edit is worked out first, shown, and then written exactly as it was shown, and refused when the file has changed while the user was asked. When a command in the sandbox ends (`command.ts`), so does everything it started, also what left its process group: a signal sent from inside a sandbox reaches all that is in it and nothing else. It ends too when the agent's process dies. Commands outside the sandbox end with their process group.

**Permission** (`permissions.ts`). A tool that changes something waits until the app core passes on the user's answer. What asks depends on the chat's mode. Connectors always ask, in both modes: even a tool that only reads tells its service what was asked. Two more things always ask, with a warning on the card: a change that could not all be undone, and a write to a file Git runs by itself, such as a hook kept in the project. The card is drawn from what is about to run, after its input was checked, and shows it whole. It shows control characters and those that turn text around as codes, so a command cannot look like another one. "Always in this chat" is kept in the app core's memory until the app quits, never on disk, and each new process of the chat is told of it. Another folder ends it, and so does another service or program behind a connector's name, for that connector's tools. It covers all file changes, or commands with the same reach, or exactly one command or connector tool. It does not cover what comes with a warning, unless it was given to the same warning.

**The sandbox** (`sandbox.ts`). On a Mac, a command runs under `sandbox-exec` with a profile that refuses everything it does not list. It may write in the folder and in temporary and cache folders, read the system and the user's language tools but not the rest of the home folder, and reach only this computer. It cannot use the keychain, read other apps' settings, or change what decides which programs Git runs: its hooks, wherever the project keeps them, and its configuration. Git takes any folder with a file called `HEAD` and a few others for a repository, so a command cannot make such a file outside a real one either (`git.ts`). That also stops `git init`, `git clone`, `git gc`, `git repack` and `git prune`, which need `full` access. What package managers download goes to a cache of the agent's, one for each folder, so nothing a command leaves there runs for another project. The model can ask for `internet` or `full` access for one command, which the user has to allow. Windows has nothing equivalent, so there each command asks. On every system, `environment.ts` gives commands the user's `PATH` and little else. One thing the sandbox cannot stop: macOS shows any program the names, arguments and, for the user's own programs, the environment of others that run. A command without internet has nowhere to send what it sees there, but the model reads its output.

**Undo** (`changes.ts`, `record.ts`, `undo.ts`). Before a file changes, a copy goes to `agent/chats/<chat>/changes/<reply>` in the data folder. A command can change anything in the folder, so before each one the whole folder is noted and copied, and compared after it. On a Mac's own disk the copies are clones, which take no space (`clone.ts`): 15,000 files take a few seconds before the first command, and a second or two around each later one. The record is on disk before anything changes. If the app or the computer stops in the middle, the rest is worked out from it at the next start.

Undo puts back a file only if it is still as the agent left it. The others stay in the record, so that undoing them can be tried again. What was there goes to the Trash first, in one folder, because a file the user saved while a command ran looks the same as one the command changed. So does a version the user saved between two of the agent's changes. On a disk without a Trash that folder stays where it is.

On other disks and on Windows copies take space, so a file over 20 MB, or beyond 500 MB in all, gets none. If it was only moved, Undo moves it back, together with whatever took its place. Folders of generated files, such as `node_modules` or Rust's `target`, and `.git` are not copied either. When something could not be put back, the agent asks before the command runs, and the reply says so after. Editing or retrying a message whose reply changed files asks for the undo first, so the chat and the folder stay in step.

**The conversation.** The harness keeps its own record of each chat, with every tool call and result, and the chat file keeps what the user sees. A reply stores the point in the record where it ended, so going on after an edit or a restart continues from the right place. A chat it has no record of, such as one that started without the agent, is handed over as text.

**Context.** The engines normally leave out the oldest turns of a conversation that is too long. An agent would lose track of its work, so its requests carry `keep_all_turns`: the engine then refuses instead, and the harness summarises the earlier parts and tries again.

**Documents** (`documents.ts`). When the agent reads a PDF or Office file, the interface takes the text out, as it does for [attachments](#attachments), because those parsers belong in its sandbox and the agent's process is not in one.

**Connectors** (`connectors.ts`) speak the Model Context Protocol, over HTTPS or as a program on this computer. Their keys and sign-ins are encrypted and never go back to the interface. The interface shows text from models, so it alone cannot add a program: the app core shows the command in a system dialog first. Programs start in a folder of their own, not in the chat's, where `npx` for one would run what it finds. Up to 25 tools in all are offered to the model at once; with more, it searches for the ones it needs. A chat's first message waits up to 15 seconds for connectors to connect. One that takes longer is not waited for again, in that chat or another, until it has connected: it is tried in the background and joins in when it answers.

**Models.** An agent needs a model that calls tools: the chat template says so for a local one, on a Mac only when it writes calls in a format the engine reads (`template.ts`), LM Studio, Ollama and another MonstarX Studio say it for theirs, and OpenRouter's catalogue lists it.

The app stores do not allow an app to run commands a model writes. Their copies hide agents, refuse the calls in the app core, and leave the harness out (`scripts/store-pack.mjs`).

## Network mode

`src/main/network` lets the app use a model on another computer, and share the one loaded here.

- **Servers** (`servers.ts`) are reached by address. The app asks for `/v1/models`, then tells which app answers: another MonstarX Studio describes its model in a `monstarx` field, LM Studio answers `/api/v0/models` (with context sizes, and `vlm` for models that read images), and Ollama answers `/api/version` (and `/api/show` about a model once it is chosen). Anything else is used as a plain OpenAI API. A remote model becomes a `ModelInfo` like any other, with `remote` set, and `EngineManager.connect` makes it the ready model without starting a process.
- **Chats** with a remote model go through the same `ChatService`, with the server's access key as a Bearer token. Another MonstarX Studio gets the app's extensions (context and thinking limits, continuing a reply); other servers get the standard OpenAI fields only, and Continue is hidden.
- **Sharing** (`share.ts`) is off unless turned on in Settings. It is an HTTP server on port 8090 on every interface that checks the access key in constant time, answers `/v1/models` with the loaded model's description, and passes `/v1/chat/completions` and `/v1/completions` to the engine, which keeps listening on `127.0.0.1`. It sends no CORS headers, so web pages cannot read its answers, and it announces itself with Bonjour as `_monstarx._tcp` (`dns-sd -R`).
- **Finding servers** (`discover.ts`) browses Bonjour for sharing copies of the app, and looks for LM Studio (port 1234) and Ollama (port 11434) on this computer. A search on request also looks at the same ports on the other addresses of each private network this computer is on. Windows has no `dns-sd`, so there the app announces and browses with its own small mDNS code (`mdns.ts`): a responder for its one service, and a browser that asks from a port of its own, so responders answer it directly. A Mac and a Windows PC find each other either way.
- **Access keys** (`keys.ts`) never reach the interface, except the sharing key, which Settings shows so it can be given to another computer. They are stored encrypted with Electron's `safeStorage`, which uses the macOS keychain, or Windows' data protection. A sharing key is four groups of five letters and digits, about 100 bits, without characters that are easy to confuse.

### Who is connected

HTTP keeps no lasting connection to count, so `clients.ts` counts the computers that show signs of using the shared model, one entry per address:

- **Another MonstarX Studio** holds a presence stream open while it uses the model: a `GET /monstarx/presence` that the server answers with a comment every 25 seconds and never ends. `presence.ts` on the other computer opens it when it connects and aborts it when it disconnects. A quit or a crash closes it too, so the server lists that computer for exactly as long as it is connected, plus 15 seconds in case the network dropped it and it comes back. Its other requests, such as a look at the model list before connecting, list nothing. A copy of the app from before presence streams gets a 404 and does not try again.
- **Any other app** is listed for five minutes after its last request.
- Any computer is listed while a reply is being written for it.

Every request the app makes to a server elsewhere says which app it comes from, in its user agent (`identity.ts`). Requests to a server it actually uses, another MonstarX Studio, also carry the computer's name in `x-monstarx-name`, which the server shows without control or direction characters. A name is only a label: anyone with the key can claim any name, so the address is shown with it. Only requests that carry the access key are counted.

## The menu bar

`src/main/tray` puts the app's icon in the menu bar (the system tray on Windows) while **Show in the menu bar** is on. `items.ts` builds the menu from the app's state as plain data: the loaded model, the memory it takes, the computers connected, and commands to unload, load another model, share, open the window or quit. `tray.ts` turns that into a native menu. The menu is rebuilt whenever that state changes, but never while it is open. The icon is a template image, so macOS draws it in the menu bar's own colour, solid while a model is ready and faint otherwise. `scripts/tray-icons.mjs` draws the images from the logo's geometry.

With the icon on, closing the window keeps the app running in the menu bar and takes it out of the Dock, so the local API and sharing go on. The window, and the Dock icon, come back from the menu. A command from the menu that needs the window, such as **Settings…**, opens the window and is sent once its page has loaded. The preload bridge holds it until the interface listens, which happens a moment later.

## Starting with the computer

**Open at login** is the system's setting, not the app's: a login item on a Mac, which System Settings can also change, and a startup entry on Windows. `login.ts` reads it from the system every time. Run from source, it is unavailable, because the login item would open Electron itself. A Microsoft Store copy opens at login through a startup task its package declares, which only Windows Settings turns on, so its Settings open that page instead of a switch.

When the system opens the app at login, Electron can tell from the event macOS sends, and Windows gets a flag on the command line. If **Start in the menu bar** is on, the app then starts without a window and out of the Dock. That needs the icon in the menu bar, the only way back to the app, so the setting is off whenever the icon is.

**Load a model at start-up** names a model the user has used or downloaded. As the app starts, once the engine and the models folder are known, it loads that model with its saved settings. Like any model the interface names, it must be a folder the user chose.

## Attachments

Files attached to a message are read in the interface (`src/renderer/src/lib/attachments.ts` and `documents.ts`) and stored with the message in its chat file:

- **Documents** become text. Text and code files are decoded as UTF-8, UTF-16 or, failing those, Windows-1252; a file with zero bytes near its start is binary and refused. PDFs are read by pdf.js in a worker, with the character maps for Chinese, Japanese and Korean bundled, since the interface may not fetch anything. Word, Excel, PowerPoint and OpenDocument files are unzipped with fflate and their XML read for text, with tables kept as rows and cells, and pages, slides and sheets marked by number.
- **Images** go only to a model the engine reported it can show images. Large pictures are scaled down to about 2.4 megapixels, and JPEGs are always redrawn, which turns photos the right way up and drops their metadata, such as where they were taken.

`src/shared/attachments.ts` decides what a model is sent: each document as its text in a `<file name="…">` tag, ahead of the message, and the images as OpenAI-style `image_url` parts. A model that reads no images is sent the text alone, which only happens to a chat started with another model. The composer counts attachments into the context meter before they are sent, from an estimate of their tokens.

Which models read images is known before loading, too: the engine check (`probe.py`) lists the architectures whose mlx-lm code includes an image processor, and model inspection marks a model with an image encoder in its files and one of those architectures.

## Languages

`src/shared/i18n` holds the text of the app in 26 languages. `t('key', values)` returns the text in the active language; the key and its `{placeholders}` are checked by the compiler against the English catalogue. The app shows one language at a time, so the active one is module state that both processes set at start-up and whenever the setting changes. The interface is keyed by language and re-mounts on a change, which is why no component subscribes to it.

Arabic sets the page direction to right to left. Spacing uses logical properties, so the layout mirrors by itself. Values dropped into right-to-left text, such as model names and numbers with units, are wrapped in Unicode isolates so they keep their own order. Each paragraph of a message is laid out in the direction of its own text, whatever the app's language.

## The first-launch step

`FirstLaunch.tsx` is shown until the user accepts the disclaimer. Settings record the version accepted (`ABOUT.disclaimerVersion`); changing that version brings the step back for everyone.

## Updates

`src/main/updates/manager.ts` is a small state machine over an update source. The real source (`electron.ts`) is electron-updater reading the project's GitHub releases. A Mac build signed with a Developer ID downloads a new version and installs it on restart. macOS refuses to let any other build replace itself, so an unsigned Mac build announces the update and links to the download instead. On Windows the app downloads the new installer, which runs as the app restarts. The build for ARM reads `latest-arm64.yml` instead of `latest.yml`, so neither build can pick the other's installer. [releasing.md](releasing.md) covers signing and publishing.

## Storage

Settings are one JSON file and each chat is its own JSON file, all in the app's data folder (`src/main/store`). Writes go through a temporary file and a rename. Anything read from disk is rebuilt field by field, so an old or hand-edited file cannot break the app. Model folders are read in place and never copied. Downloaded models go to the models folder, `~/Models` unless Settings name another.

## Testing

- **Unit tests** (`npm test`) sit next to the code they cover. They use temporary folders and hand-written safetensors and GGUF headers. They use stand-in HTTP servers for the chat service, for Hugging Face and for llama-server; the Hugging Face one can cut a download short, ignore a range request or send damaged bytes. A stand-in engine script covers the engine manager, and stand-in llama.cpp archives cover setting it up. None of them needs Python, llama.cpp or a model.
- **The llama.cpp check** (`engine/llama/llama.integration.test.ts`) loads a real GGUF model in a real `llama-server` through the engine manager and chats with it through the chat service. It runs when `MXS_LLAMA_SERVER` and `MXS_LLAMA_MODEL` name a build and a small model.
- **The end-to-end test** (`e2e/smoke.mjs`) drives the built app with Playwright through its main flow, with a real engine and a real model: MLX on a Mac, and llama.cpp on Windows, set up through the app. That includes downloading a model from the list, served by a stand-in for Hugging Face. CI runs it on Windows in light and dark, and on Windows on ARM with the app installed from its installer, and keeps the screenshots.
- **The agent tests** (`src/main/agent/*.test.ts`) run the real harness against a scripted model and a scripted connector. On a Mac they also try real commands in the real sandbox. `e2e/agent.mjs` drives agent chats in the built app the same way, with no engine, and CI runs it on a Mac and on Windows.
- **The mDNS check** (`network/mdns.interop.test.ts`) announces and browses against Apple's Bonjour on a Mac, in both directions. It runs when `MXS_MDNS_INTEROP` is set.
- **The download-list check** (`scripts/check-models.py`) confirms that every model in the list loads in its engine, from the model's headers alone, that the list says correctly whether the engine shows it images, and that the engine reads its replies apart: a reply the chat template writes in the model's own format goes through the detokenizer and the reply parser, and its reasoning, answer and tool call must come back unchanged, ending on a stop token. `scripts/check-tool-calls.py` checks whole, broken and cut-off tool calls without a model. The **Model check** workflow runs both on a Mac whenever the list, the engines or the engine server change.
- **The Memory Saver check** (`scripts/check-memory-saver.py`) compares each listed mixture-of-experts model with and without the presets, on random weights in the model's real shapes. `e2e/memory-saver.mjs` runs one with its real weights in the app. `scripts/check-drafts.py` checks replies with a draft on tiny models. `scripts/check-expert-memory.py` checks that memory is given back and counted right, under every level of memory pressure. All are run by hand when Memory Saver changes, because they need more memory than the workflow's Mac has.
- **The install test** (`e2e/install.mjs`) installs the engine through the app's setup screen. It downloads a few hundred megabytes, so it is run when the install flow or the pinned engine changes.
