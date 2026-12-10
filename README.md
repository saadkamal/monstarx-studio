# MonstarX Studio

Run a local model from a folder on your computer, with an optional adapter, behind a clean chat window and a local OpenAI-compatible API.

![A chat with a base model and an adapter loaded, and the model panel open](docs/images/chat-light.png)

MonstarX Studio is for people who make or modify models: fine-tunes, adapters, mixed-precision builds and architectures that came out last week. Those models fall through the cracks of catalog-first apps:

- **Adapters need a terminal.** Running a base model with an adapter takes command-line flags, and a server that quietly drops the adapter when a chat app asks for the model by another name.
- **New architectures land in pull requests first.** Apps ship a fixed engine, so a days-old model cannot run.
- **Settings hide behind flags.** Thinking, context and reply length are JSON arguments.

Here you pick a folder, add an adapter if you have one, and chat.

> **For experiment and research only.** MonstarX Studio runs whatever model you give it, including models whose safety behaviour has been removed. You are responsible for the models you run and for what you do with them. Read the [disclaimer](DISCLAIMER.md) before you use it.

## What it does

- **Loads a model from a folder.** Nothing is copied or downloaded. The app reads the folder and shows what it found: architecture, layout, quantization, size, what the chat template supports and whether it fits in memory.
- **Adds an adapter and checks that it fits.** An adapter made for another model is caught before loading. mlx-lm on its own would load it without complaint and change nothing.
- **Installs its own engine.** The first launch downloads Python and a pinned build of [mlx-lm](https://github.com/ml-explore/mlx-lm) into the app's data folder. Nothing else on the computer changes, and no terminal is involved. You can also point the app at a Python environment of your own.
- **Chats, with thinking folded away.** Replies stream in with Markdown and highlighted code. A model's reasoning sits behind a "Thought for 6 s" line. Each reply shows its speed and time to first token.
- **Puts the everyday controls in reach.** Thinking and its effort level, a limit on how long it thinks, context, reply length and system prompt, remembered per model. A reply that runs out of length can be continued with one click.
- **Serves a local API.** While a model is loaded, any app that speaks the OpenAI API can use it at `http://127.0.0.1:8080/v1`. Whatever model name the app sends, it gets the loaded model, adapter included.
- **Frees memory when you unload.** A model lives in its own process. Unloading ends that process, so the memory comes back at once.
- **Speaks 26 languages.** The app follows your device's language and lets you switch in Settings. Arabic is laid out right to left.
- **Keeps itself up to date.** The app looks at this repository's releases and tells you when there is a new version. A signed build downloads and installs it for you.

## Status

This is an early version. It runs on Macs with Apple silicon, through MLX. Windows support through llama.cpp is planned; see the [roadmap](#roadmap). Builds are published on the [releases page](https://github.com/saadkamal/monstarx-studio/releases). Until they are signed with an Apple Developer ID, macOS asks you to approve the app in System Settings → Privacy & Security the first time you open it, and updates are announced rather than installed for you. You can also run it from source.

## Get started

You need a Mac with Apple silicon and [Node.js](https://nodejs.org) 22 or later.

```bash
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm install
npm run dev
```

On first launch:

1. Read the short notice about what the app is for and click **I understand**.
1. Click **Set up engine**. This downloads Python and the MLX engine, about 520 MB once installed, and takes a few minutes.
1. Click **Choose model folder** and pick a folder that holds an MLX model: `config.json` next to `.safetensors` files.
1. Optionally click **Add adapter** and pick a folder with `adapters.safetensors` and `adapter_config.json`.
1. Click **Load model**, then start typing.

![The model card, with an adapter checked against the base model](docs/images/model-card-light.png)

## Languages

The app is available in English, Japanese, Chinese (Simplified), Korean, Spanish, Portuguese (Brazil), French, German, Italian, Dutch, Swedish, Danish, Estonian, Luxembourgish, Maltese, Russian, Arabic, Hindi, Bengali, Tamil, Thai, Vietnamese, Indonesian, Malay, Swahili and Hausa.

English is the source. The other 25 were translated by machine and have not yet been reviewed by native speakers, so expect rough edges, most of all in the languages with less software written in them. Corrections are very welcome: each language is one file in [`src/shared/i18n/messages`](src/shared/i18n/messages), and [CONTRIBUTING.md](CONTRIBUTING.md#translations) explains how to change one.

The disclaimer's full legal text is shown in English in every language; its summary on the first-launch screen is translated.

## Use the local API

The model panel shows the address and the model name, each with a copy button. Any OpenAI-compatible client works:

```bash
curl http://127.0.0.1:8080/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model": "any-name", "messages": [{"role": "user", "content": "Hello"}]}'
```

The port is in Settings. If it is taken when a model loads, the app picks a free one and shows it in the model panel.

## How it works

The app has three parts, each in its own process:

- **The interface** is a sandboxed web page. It has no access to files or the network and talks only to the app core, through a small typed bridge.
- **The app core** inspects model folders, manages the engine, streams replies and stores chats and settings.
- **The engine** is a Python process running mlx-lm's server behind a thin wrapper, [`resources/engine/mlx_server.py`](resources/engine/mlx_server.py). The wrapper applies the adapter to every request, enforces the context limit and reports progress to the app.

[docs/architecture.md](docs/architecture.md) covers this in detail.

## Development

```bash
npm run dev        # run the app with hot reload
npm run check      # types, lint and unit tests
npm run build      # build the app into out/
npm run dist:mac   # package a .dmg (unsigned)
```

The end-to-end test drives the built app through its main flow with a real engine and a real model:

```bash
MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/small-mlx-model npm run test:e2e
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for how the code is organised and what a change needs before it merges, and [docs/releasing.md](docs/releasing.md) for how a release is signed and published.

## Security

- The interface runs sandboxed, with no Node access and a content security policy that blocks all network requests. Model output is rendered as Markdown without raw HTML.
- The app core only reads folders you picked in a system file dialog, or that are in your list of recent models.
- The engine installer and the engine itself are pinned: uv by version and SHA-256 checksum, mlx-lm by commit.
- The local API listens on `127.0.0.1` only and has no password. Like `mlx_lm.server`, it answers any program on this computer, and web pages open in your browser can reach it too. An allow-list for this is on the roadmap. Unload the model when you don't want it reachable.

- To find updates, the app contacts GitHub when it starts and every six hours. It sends nothing about you or your models. You can turn this off in Settings.

To report a vulnerability, please open a private security advisory on GitHub instead of a public issue.

## Roadmap

- **Inputs and layouts:** images for vision models through mlx-vlm, PDFs and documents.
- **Engine versions per model:** pin a model to a release, commit or pull request, and keep several engines side by side.
- **Faster generation:** speculative decoding with draft models.
- **Windows:** GGUF models and LoRA adapters through llama.cpp, on NVIDIA, AMD and Intel GPUs.
- **Local API:** an on/off switch, an origin allow-list and a list of recent requests.
- **Release:** builds signed with an Apple Developer ID and notarized, so they open without a warning and update themselves.

## Disclaimer

MonstarX Studio is provided as is, for experiment and research purposes only. It contains no model. If you use it to run an abliterated or otherwise modified model, you do so entirely at your own risk: the author and Monstar Lab Pte Ltd accept no responsibility for that choice, for anything a model produces, or for anything anyone does with it. The full terms are in [DISCLAIMER.md](DISCLAIMER.md), and the app shows them under About.

## About

MonstarX Studio is an open-source project created by **Saad Kamal** ([GitHub](https://github.com/saadkamal), [X](https://x.com/saadkamal), [Hugging Face](https://huggingface.co/saadkamal)) at **Monstar Lab Pte Ltd**, the company behind [monstarx.com](https://monstarx.com).

## License

[MIT](LICENSE).

MonstarX Studio builds on [MLX](https://github.com/ml-explore/mlx) and [mlx-lm](https://github.com/ml-explore/mlx-lm) by Apple's machine-learning research team, [uv](https://github.com/astral-sh/uv) by Astral, and [Electron](https://www.electronjs.org).
