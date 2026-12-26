# Contributing

Thanks for your interest in MonstarX Studio. This page covers how to set up, how the code is organised and what a change needs before it merges.

## Set up

You need a Mac with Apple silicon and Node.js 22 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts the app with hot reload for the interface. Changes to the app core restart the app.

To try things without touching your real settings and chats, give the app its own data folder:

```bash
MONSTARX_STUDIO_DATA=/tmp/studio-scratch npm run dev
```

## Before you open a pull request

```bash
npm run check
```

This runs the type checker, the linter and the unit tests. For a change to the engine, loading or chat, also run the end-to-end test with a small model:

```bash
MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/small-mlx-model npm run test:e2e
```

Any interpreter with mlx-lm works for `MXS_E2E_PYTHON`, including the one the app installs under its data folder. `mlx-community/Qwen3-0.6B-4bit` is a good test model: it is 335 MB and supports thinking.

After building, run `node e2e/openrouter.mjs` to exercise the hosted chat UI against a simulated OpenRouter service. Set the same model and Python variables to include side-by-side comparisons with a real local model.

For a change to agents, run `node e2e/agent.mjs` after building. It drives agent chats in the app with a scripted model, so it needs no engine. Set `MXS_E2E_APP` to a packaged app's executable to test that instead, which also covers the files `scripts/bundle-agent.mjs` lays out.

For a change to Memory Saver, compare the listed mixture-of-experts models with and without it. The script downloads no weights, and takes the Python of the engine the models are listed for:

```bash
python -I scripts/check-memory-saver.py src/main/library/catalog.json --engine main
```

For a change to draft models or to how Memory Saver uses them, also check that wrong guesses are taken back. This takes seconds, with the Python of each engine:

```bash
python -I scripts/check-drafts.py
```

For a change to how Memory Saver takes and gives back memory, check that it still counts it right. This takes seconds and about 2 GB of memory:

```bash
python -I scripts/check-expert-memory.py
```

Then test the app with a real one, such as the 4-bit MLX Inkling 2 Mini or Qwen4 35B-A3B. Point `MXS_E2E_MODEL` at its folder, set `MXS_E2E_PYTHON` as above, and run `node e2e/memory-saver.mjs` after building. The test loads both presets in an isolated Studio profile.

For a change that reads or writes files, starts a process or opens a connection, also run the Mac App Store build in its sandbox, which blocks those unless the app has the right to them. It ships its own MLX engine, which `scripts/bundle-mlx.mjs` builds, and needs a small MLX model, such as `mlx-community/Qwen3-0.6B-4bit`:

```bash
npm run build && node scripts/bundle-mlx.mjs
npx electron-builder --mac mas --arm64 --config e2e/electron-builder.sandbox.yml
MXS_E2E_MODEL=/path/to/small-mlx-model node e2e/sandbox.mjs
```

For a change to how the engine reads replies or requests, check that tool calls still work, whole, broken and cut off. This takes seconds and no model, with the Python of each engine:

```bash
python -I scripts/check-tool-calls.py
```

`npm run format` fixes formatting and import order.

A change people will notice also goes into [docs/product.md](docs/product.md), the list of everything the app does that the website is written from. Mark what is new in the coming release as **New**, and take the mark off what was new in the release before.

## Where things live

| Folder             | What is in it                                                                   |
| ------------------ | ------------------------------------------------------------------------------- |
| `src/shared`       | Types and pure functions used on both sides, the IPC contract and translations. |
| `src/main`         | The app core: models, engine, chat, storage.                                    |
| `src/preload`      | The bridge that exposes `window.studio` to the interface.                       |
| `src/renderer`     | The interface: React components and one state store.                            |
| `resources/engine` | Python scripts that run inside the MLX engine's environment.                    |
| `resources/tray`   | The menu bar icon's images, drawn by `node scripts/tray-icons.mjs`.             |
| `scripts`          | Tools for maintainers, such as the check for the download list.                 |
| `e2e`              | End-to-end tests that drive the built app.                                      |
| `build`            | The app icon, used when packaging.                                              |

[docs/architecture.md](docs/architecture.md) explains how the parts fit together, and [docs/product.md](docs/product.md) lists everything the app does.

## How we write code

- **The app core does not trust the interface.** Anything that crosses the bridge is rebuilt from known fields in `src/main/validate.ts`. New IPC channels go into `src/shared/ipc.ts` first; the compiler then points at everything that needs to change.
- **Modules do one thing and do not know about Electron unless they must.** Model inspection, the engine manager, the chat service and the stores take their dependencies as arguments, which is what makes them testable without a window.
- **Comments say why.** The code already says what it does. A comment earns its place by explaining a constraint, a trade-off or a surprise.
- **Tests go next to the code** as `*.test.ts`, and test behaviour through the module's public functions.
- **No new runtime dependencies in the app core** without a good reason. It currently has none beyond Electron and Node.

## How we write the interface

- **Plain words.** "Thinking", not `enable_thinking`. "Reply length", not `max_tokens`. If a term needs explaining, pick another one.
- **One obvious next step per screen.** Choose model, then Load, then Send. Advanced options sit behind "More".
- **Every error says what happened and what to do next**, with the technical details one click away.
- **Monochrome.** Colour is for status only. Tokens are in `src/renderer/src/styles.css`; use them instead of literal colours, and check both light and dark.
- **Keyboard and screen readers.** Every control has a name and a visible focus state.

## Translations

Every piece of text the app shows lives in a catalogue under `src/shared/i18n/messages`. English, in the `en` folder, is the source; each other language is one file with the same keys.

- **To fix a translation,** edit the entry in that language's file. Keep each `{placeholder}` exactly as it is; it can move within the sentence.
- **To add text to the app,** add a key to the English catalogue and use it with `t('your.key')`. The compiler then lists every language file that lacks the key. Never build a sentence by joining translated pieces, because word order differs between languages: write one message with placeholders.
- **To add a language,** add it to `src/shared/i18n/locales.ts`, create its file, and register it in `messages/index.ts`.

`npm test` checks that every language has every entry with the same placeholders. `e2e/languages.mjs` runs the app through every language and saves screenshots to look over.

Text that reaches the screen from the app core is translated there, in the language that is active when the message is made. Engine output and the `details` of an error stay as the engine wrote them.

## Adding a model to the download list

The models the app offers to download are listed in [`src/main/library/catalog.json`](src/main/library/catalog.json). Each entry describes a model once, then gives its builds: `mlx` for a Mac and `gguf` for Windows. Every build must load in its engine, so adding one takes a check.

1. **Describe the model:**
   - **Identity:** a short `id`, the `name` people know it by, its `maker`, the original model as `sourceRepo`, and the original's licence.
   - **From its files:** `contextWindow` (`max_position_embeddings`, or `model_max_length`), `released` (the original's publication date) and `capabilities`. For `capabilities`, `thinking` and `tools` come from what its chat template reads; `vision` says whether the engine shows the model images, which `scripts/check-models.py` checks: its config needs a `vision_config` and the engine an image processor for its architecture.
   - **What it is:** a `strength` (`everyday`, `reasoning`, `coding` or `lightweight`), `parameters` in billions (`active` only for a mixture-of-experts model), and a `description`. The description is one or two plain sentences in English, taken from the original model's card, with no claims the card does not make.
2. **Pick an MLX build** on Hugging Face, usually a 4-bit one from `mlx-community`. It must be public and not gated. In `mlx`, give its `repo`, `revision`, `sizeBytes` and `architecture` (`model_type` in its `config.json`). Pin it: `revision` is the repository's current commit, from `https://huggingface.co/api/models/<repo>` (the `sha` field). The app downloads exactly that commit, so a later change to the repository cannot reach users unchecked. Set `engine` only for a model the main engine cannot run, using the `name` of an engine in [`src/main/engine/catalog.ts`](src/main/engine/catalog.ts). Set `"tools": false` for a model that uses tools whose calls the engine cannot read; `scripts/check-models.py` tells you.
3. **Pick a GGUF build** of the same model, not a fine-tune or a merge: the maker's own, then `ggml-org`, `unsloth`, `bartowski` or `lmstudio-community`, in that order. Take the quantization that matches the MLX build, `Q4_K_M` for a 4-bit one. Read its chat template too: some repositories change it, such as by adding a default system prompt, and one that keeps the maker's template is the better pick. In `gguf`, give its `repo` and `revision`, the `quantization`, the `architecture` (`general.architecture` in the file's header) and its `files`, every part in order, each with its `path`, `sizeBytes` and `sha256` from `https://huggingface.co/api/models/<repo>/tree/<revision>?recursive=1&expand=true`. For a model that reads images, add its `mmproj` file as `projector`.
4. **Check the MLX build** with the Python of its engine. Any engine the app has installed is in `~/Library/Application Support/MonstarX Studio/engine/environments`:

   ```bash
   python -I scripts/check-models.py src/main/library/catalog.json --engine main --only <id>
   ```

   The script downloads the model's config, tokenizer and the header of each weight file, a few megabytes in all. It then builds the model in the engine with placeholder weights and has the tokenizer format a chat. It also says what `sizeBytes` should be, if the entry has it wrong.

   It then checks that the app reads the model's replies. The chat template writes a reply with known reasoning and a known answer in the model's own format, and the engine reads it as it reads a generated one, with the app's changes in `resources/engine/mlx_server.py`. The reasoning and the answer must come back apart and unchanged, with no special tokens in them, and the reply must end on a token the engine stops at. A model fails here when its reply format is one the engine does not read, as Muse Glimmer's was: its reasoning and headers would show up in its answers. The fix then goes in `mlx_server.py`, next to the other reply formats.

   The **Model check** workflow runs the script for every model on the main engine whenever the list, the engines or the engine server change. Inkling 2's engine is checked by hand, with its own Python.

`npm test` checks that every entry is complete, that each MLX build names the right engine for its architecture, and that each GGUF build's architecture is one the pinned llama.cpp build runs.

## Moving to a newer llama.cpp

The llama.cpp build the app downloads on Windows is pinned in [`src/main/engine/llama/build.ts`](src/main/engine/llama/build.ts): a release tag, and each archive with its size and SHA-256, from `gh api repos/ggml-org/llama.cpp/releases/tags/<tag> --jq '.assets[] | {name, size, digest}'`. After changing it:

1. Run `node scripts/llama-architectures.mjs`, which writes the architectures the new build knows to `architectures.json`.
2. Run the llama.cpp check with the new build and a small model (see `src/main/engine/llama/llama.integration.test.ts`), and the end-to-end test on Windows, which CI runs.
3. Read the release notes for changes to `llama-server`'s flags, its log lines (`log.ts` reads the memory ones) and its API (`front.ts` uses `/v1/chat/completions/input_tokens`, `return_progress` and the thinking budget fields).

## Reporting bugs

Please include what you did, what you expected and what happened. For a model that will not load, the "Copy details" button on the error and the engine log at the bottom of the model panel have what we need.
