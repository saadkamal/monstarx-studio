# MonstarX Studio

Run a local model on your Mac or Windows PC, with an optional adapter, behind a clean chat window and a local OpenAI-compatible API.

![A chat with a base model and an adapter loaded, and the model panel open](docs/images/chat-light.png)

MonstarX Studio is for people who make or modify models: fine-tunes, adapters, mixed-precision builds and architectures that came out last week. Those models fall through the cracks of catalog-first apps:

- **Adapters need a terminal.** Running a base model with an adapter takes command-line flags, and a server that quietly drops the adapter when a chat app asks for the model by another name.
- **New architectures land in pull requests first.** Apps ship a fixed engine, so a days-old model cannot run.
- **Settings hide behind flags.** Thinking, context and reply length are JSON arguments.

Here you pick a model, add an adapter if you have one, and chat.

> **For experiment and research only.** MonstarX Studio runs whatever model you give it, including models whose safety behaviour has been removed. You are responsible for the models you run and for what you do with them. Read the [disclaimer](DISCLAIMER.md) before you use it.

## Memory Saver for local models

Run large models in **5, 10 or 15 GB of memory** on an Apple silicon Mac, and keep the rest for your other apps. Memory Saver works with mixture-of-experts models, which use only a few of their experts for each word. Studio keeps the rest of the model in memory and reads experts from your SSD as they are needed. The weights are the ones you downloaded, so the answers keep their quality. Replies are slower.

On the model’s card, choose a size under **Memory Saver**, then **Load model**. More memory makes replies faster. These models in Studio’s list work with 5 GB and 10 GB: Qwen4 35B-A3B, Inkling 2 Mini, Gemma 4 26B-A4B, gpt-oss 20B and 120B, Flint, Nemotron 3.5 Lightning, Qwen3.6 35B-A3B, GLM-4.7 Flash, Qwen3 Coder Next and LFM2 24B-A2B. So do other MLX mixture-of-experts models you open from a folder, when what stays in memory fits.

Studio offers **15 GB** when the model would take more than that without Memory Saver, and your Mac can give a model that much. A Mac with 24 GB of memory can. For gpt-oss 20B and LFM2 24B-A2B, the full model already needs less.

A model that is not a mixture of experts uses all its weights for every word. Reading those from an SSD takes about a second per word or longer, so Studio does not offer these presets for them.

#### How fast are replies?

| Model          | 15 GB | 10 GB | 5 GB | Draft model |
| -------------- | ----: | ----: | ---: | ----------: |
| Gemma 4 26B    |     – |    87 |   24 |      859 MB |
| Qwen3.6 35B    |    95 |    60 |   24 |     1.05 GB |
| gpt-oss 20B    |     – |    44 |   10 |           – |
| Qwen4 35B      |    50 |    36 |   20 |      790 MB |
| Inkling 2 Mini |    50 |    27 |   11 |      990 MB |

These are approximate tokens per second on a 48 GB Apple M3 Max, averaged over four short questions with replies of up to 200 tokens. Gemma 4 26B has not been timed at 15 GB yet, and gpt-oss 20B does not need it. Your speed depends on your Mac, its SSD and the text. A weak charger or other apps that use the SSD can halve it.

Long texts take time to read before the reply starts. At 15 GB, about 9,000 tokens took Qwen3.6 35B 17 seconds, Qwen4 35B 33 seconds and Inkling 2 Mini 38 seconds.

A draft model is a small model that guesses the next words. The large one checks several guesses at once, which takes less time than writing them one by one, and keeps only those it would have written itself. Studio downloads the draft when you first load the model with one of these sizes. After that you can chat offline.

### Smaller batches

On a local MLX or GGUF model’s card, choose **Memory Saver → Smaller batches**, then **Load model**. If the model is already running, open its settings, change the selection and click **Reload**. Studio remembers your choice for each model. The default is **Off**.

Smaller batches reduce the temporary memory used to process prompts. The full model still needs to fit in memory. Savings vary by model and prompt, and replies may take longer. This mode keeps your context length, works with adapters and needs no extra downloads.

### Qwen4 35B

Keep more RAM available for other apps while chatting with Qwen4 35B-A3B. On a 48 GB Apple M3 Max, the **10 GB preset reduced estimated peak memory by 71%** and decoded at least 30 tokens/s on **86 of 100 fresh chats**. The **5 GB preset reduced peak memory by 85%**, with a longer wait for replies. Studio reads expert weights from SSD as Qwen needs them and uses the original 4-bit MLX weights at both settings.

| Preset             | Estimated peak memory | Decode tokens/s | Median time to first token | Correct answers |
| ------------------ | --------------------: | --------------: | -------------------------: | --------------: |
| Off (fully loaded) |              33.55 GB |            60.3 |                     0.19 s |          88/100 |
| 10 GB              |               9.77 GB |            38.2 |                     3.02 s |          90/100 |
| 5 GB               |               4.99 GB |            22.2 |                     4.54 s |          87/100 |

Each mode answered the same 50 GSM8K and 50 MMLU questions with thinking off. Decode speed measures generation after the first token. [Benchmark method, per-question results and signed-app tests](docs/benchmarks/qwen4-memory-saver.md) These results are from version 0.5.1. Later versions keep the experts in memory differently, and have not been measured on the full question set.

On Apple silicon, open **Qwen4 35B-A3B** from Studio’s catalogue, choose **15 GB**, **10 GB** or **5 GB** under **Memory Saver**, then click **Load model**. All three work for text chat and the local API. **10 GB** and **15 GB** also accept images with compatible Qwen4 weights. For adapters, choose **Off** or **Smaller batches**. [Get the GitHub desktop release](https://github.com/saadkamal/monstarx-studio/releases/latest)

Versions up to 0.8.0 also kept an 18 GB copy of the experts on your SSD. Studio no longer needs it and deletes it when it starts.

## Let a model do the work

In the GitHub desktop app for Mac and Windows, a model can work as an agent. Click **Agent** under the message box, choose a folder, and describe the job:

- “Go through the receipts in this folder and make a table of what I spent each month.”
- “Rename these scans by date and sender, and sort them into folders.”
- “The tests fail since yesterday. Find out why and fix it.”

The model reads and writes files, moves and deletes them, searches them, takes the text out of PDFs and Office documents, looks at pictures if it can read them, runs commands, and checks its own work. With a model on your computer, all of it happens on your computer, and works offline. Each step shows in the chat as it happens. Open one to see the lines that changed or what a command printed.

![The agent has read twelve receipts and asks before it saves a table of them](docs/images/agent-light.png)

**You decide what it may do.**

|                       | **Ask first** (the default)        | **Work alone**                                                    |
| --------------------- | ---------------------------------- | ----------------------------------------------------------------- |
| Reading in the folder | Without asking                     | Without asking                                                    |
| Changing files        | Shows you the change and asks      | Without asking, in the folder                                     |
| Commands on a Mac     | Shows you the command and asks     | Without asking when they are kept to the folder, with no internet |
| Commands on Windows   | Shows you the command and asks     | Shows you the command and asks                                    |
| Using a connector     | Shows you what it sends and asks   | Shows you what it sends and asks                                  |
| What cannot be undone | Asks, and says so                  | Asks, and says so                                                 |
| Anything beyond that  | Asks, and says what it could reach | Asks, and says what it could reach                                |

**You can undo it.** Under each reply is the list of files it changed, and **Undo** puts them back, those changed by commands included. A file you have edited since is left alone. What Undo replaces goes to the Trash, or the Recycle Bin on Windows, so nothing is lost if you change your mind. The copies are kept for 30 days. Undo does not cover everything: Git’s own files, installed packages such as `node_modules`, and files outside the folder stay as they are, and a file too large to copy can only be moved back. Studio tells you before it does something that Undo cannot cover, and under the reply after.

**On a Mac, commands run in a sandbox** that macOS enforces: they can change files only in the chosen folder, cannot read the rest of your home folder, and have no internet. When such a command ends, whatever it started ends with it. A command that needs more has to ask you. Windows has no such sandbox for commands, so there you are asked about each one. On both, the agent’s own file tools never leave the folder, and Studio refuses to work in your whole home folder, system folders and folders with keys.

**Connectors give it more tools.** In **Settings → Connectors**, add any service or program that speaks [MCP](https://modelcontextprotocol.io), such as your notes, calendar or code host. Studio opens the sign-in page of a service that has one, and keeps keys and sign-ins encrypted. The agent always asks before it uses a connector’s tool, and shows what it is about to send. You can allow a tool for the rest of the chat. Before a program is added as a connector, Studio shows its command in a separate window and starts it only if you say yes.

**Which models can do this?** Any that can use tools: on this computer, on another one through MonstarX Studio, LM Studio, Ollama or another OpenAI-compatible server, or through OpenRouter. A model’s card shows **Tools** when it can. On a Mac, Studio cannot yet read the tool calls of a few models, such as Llama 3 and Phi-4 mini, so they only chat.

Bigger models do far better. We gave three models nine office jobs, such as sorting files, making a table of receipts and updating a price list, on a Mac with 15 GB of memory for the model:

| Model          | Jobs done right | Average time |
| -------------- | --------------: | -----------: |
| Qwen4 35B      |        35 of 36 |   2 min 15 s |
| Qwen3.6 35B    |        47 of 54 |   1 min 25 s |
| Inkling 2 Mini |          9 of 9 |   1 min 42 s |

Pick Qwen4 when it has to be right, and Qwen3.6 when it should be quick. Most of their mistakes were in sorting files and adding up a pile of 48 receipts, so check such results. [The jobs and how we measured](docs/benchmarks/agents.md)

An agent also needs room to work: Studio offers to raise the context to 32k tokens when it is set lower. When a long job outgrows it, the earlier parts are summarised and the work goes on.

A folder can carry its own instructions for the agent in a file named `AGENTS.md`.

A model can misread a file or your request, and text in a file or web page can try to mislead it. Use **Ask first** for anything you care about, and keep a backup. The copies of Studio from the app stores do not have agents, because the stores do not allow an app to run commands.

## Chat with OpenRouter or compare two models

In the GitHub desktop app for Mac and Windows, open **OpenRouter** in the left sidebar. Connect your own API key, search by model or provider, and choose **New chat** to use a hosted model. The picker shows the context window and advertised input and output prices per million tokens. The **Free** filter narrows the list to free models. [Introduced in Studio 0.6.0](https://github.com/saadkamal/monstarx-studio/releases/tag/v0.6.0)

To evaluate your local model, load it, open **OpenRouter**, choose a hosted model and select **Compare with local model**. Send a prompt once to see both answers, with generation speed, time to first token and the hosted cost when reported. Each model sees its own answers on follow-ups. Stop or retry either answer independently. **Continue with this model** opens a separate chat with that model’s side of the conversation. **Review with other model** puts the selected answer into a fresh draft for the other model. Edit it and press Send when you want a second opinion.

Local chat works offline. In a hosted chat or comparison, OpenRouter and its provider receive the messages and attachments for the hosted model, and OpenRouter bills your account. The local API continues to serve your loaded local model. [OpenRouter privacy](https://openrouter.ai/privacy)

## What it does

- **Downloads popular models.** A list of 30 models from Hugging Face, including Qwen4, Gemma 4, Llama, gpt-oss, DeepSeek R1, Nemotron, Mistral, Muse Glimmer and Inkling 2, each marked for whether it fits in this computer's memory. Each comes as an MLX build on a Mac and a GGUF build on Windows. A download goes to a models folder of your choice, continues where it stopped, and checks every file against the checksum Hugging Face publishes. Each model is pinned to a version that was checked to load in the app's engine.
- **Keeps your models in one place.** Models you downloaded, opened or used with an adapter are listed together, so switching takes a click.
- **Loads a model where it is.** An MLX model folder on a Mac, a GGUF file on Windows. The model stays in its original folder. The app reads the model and shows what it found: architecture, quantization, size, what the chat template supports and whether it fits in memory.
- **Adds an adapter and checks that it fits.** An adapter made for another model is caught before loading. mlx-lm on its own would load it without complaint and change nothing. On Windows, adapters are LoRA adapters in GGUF form.
- **Installs its own engine.** On a Mac, the first launch downloads Python and a pinned build of [mlx-lm](https://github.com/ml-explore/mlx-lm) into the app's data folder. A model whose architecture is still in an mlx-lm pull request, such as Inkling 2, gets an engine version of its own, installed next to the main one the first time it loads. On Windows, it downloads a pinned build of [llama.cpp](https://github.com/ggml-org/llama.cpp) for the graphics card: CUDA for NVIDIA, Vulkan for AMD and Intel, or the processor build without one. Nothing else on the computer changes, and no terminal is involved.
- **Chats, with thinking folded away.** Replies stream in with Markdown and highlighted code. A model's reasoning sits behind a "Thought for 6 s" line. Each reply shows its speed and time to first token.
- **Reads the files you attach.** Drop, paste or pick text and code files, Markdown, PDFs, Word, Excel, PowerPoint and OpenDocument files: the model reads their text, and you can open each to see exactly what it was given. Models that read images, such as Qwen4 and Inkling 2, also take pictures; large photos are scaled down and stripped of their metadata first.
- **Puts the everyday controls in reach.** Thinking and its effort level, a limit on how long it thinks, context, reply length and system prompt, remembered per model. A reply that runs out of length can be continued with one click.
- **Works as an agent.** A model that can use tools works in a folder you choose: it reads, writes and organises files, runs commands and uses your connectors. You see each step, allow what matters, and can undo what it changed.
- **Serves a local API.** While a model is loaded, any app that speaks the OpenAI API can use it at `http://127.0.0.1:8080/v1`. Whatever model name the app sends, it gets the loaded model, adapter included.
- **Works across your network.** Chat with a model on another computer: another MonstarX Studio that shares its model, LM Studio, Ollama or any OpenAI-compatible server. Copies of MonstarX Studio that share announce themselves, and a search finds LM Studio and Ollama. Sharing the model loaded here is off until you turn it on in Settings, and then needs an access key.
- **Runs quietly as a server.** Turn on **Show in the menu bar** (the system tray on Windows) and the app stays there when you close its window. Its menu shows the loaded model, the memory it takes and who is connected, and loads, unloads and shares models. In **Settings → Advanced** it can also open at login, start without a window, and load a model of your choice whenever it starts.
- **Frees memory when you unload.** A model lives in its own process. Unloading ends that process, so the memory comes back at once.
- **Speaks 26 languages.** The app follows your device's language and lets you switch in Settings. Arabic is laid out right to left.
- **Keeps itself up to date.** The app looks at this repository's releases and tells you when there is a new version. A signed build downloads and installs it for you.

## Status

This is an early version. It runs on Macs with Apple silicon and macOS 14 or later, through MLX, and on 64-bit Windows 10 and 11, through llama.cpp. The Windows build for ARM processors is new in 0.10.1.

## Get it from the app stores

<p>
  <a href="https://apps.apple.com/app/id6846155974"><img src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-mac-app-store/black/en-us?size=250x83" alt="Download on the Mac App Store" height="48"></a>
  &nbsp;
  <a href="https://apps.microsoft.com/detail/9NPLVMKKNPCS"><img src="https://get.microsoft.com/images/en-us%20dark.svg" alt="Download from the Microsoft Store" height="48"></a>
</p>

The store copies install and update through their store, and ship their engine, so there is nothing to set up: MLX on the Mac, and llama.cpp on Windows, on any graphics card through Vulkan or on the processor. They offer the same models, apart from Inkling 2 on the Mac, which needs an engine of its own. The copies below, from GitHub, set up their engine on first launch and update themselves.

## Get started on a Mac

You need a Mac with Apple silicon and macOS 14 Sonoma or later.

1. [Download MonstarX Studio for Mac](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-mac-arm64.dmg), open the `.dmg` and drag MonstarX Studio to Applications. The app is signed and notarized by Apple, so it opens without a warning and installs its own updates.
1. Read the short notice about what the app is for and click **I understand**.
1. Click **Set up engine**. This downloads Python and the MLX engine, about 520 MB once installed, and takes a few minutes.
1. Click **Download** next to a model in the list, then **Open** when it is done. Or click **Choose model folder** and pick a folder that holds an MLX model: `config.json` next to `.safetensors` files.
1. Optionally click **Add adapter** and pick a folder with `adapters.safetensors` and `adapter_config.json`.
1. Click **Load model**, then start typing.

## Get started on Windows

You need 64-bit Windows 10 or 11 on an Intel or AMD processor, or Windows 11 on a Snapdragon processor. A graphics card makes models much faster: NVIDIA cards run on CUDA, and AMD and Intel cards on Vulkan. Without one, models run on the processor.

Windows shows which processor you have under **Settings → System → About**.

1. Download MonstarX Studio [for Intel and AMD processors](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-x64.exe) or [for Snapdragon and other ARM processors](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-arm64.exe), and run it. The installer is signed by Monstar Lab Pte Ltd. It installs for your user account, without asking for an administrator, and opens. If Windows SmartScreen says it protected your PC, click **More info**, then **Run anyway**.
1. Read the short notice about what the app is for and click **I understand**.
1. Click **Set up engine**. This downloads llama.cpp for your graphics card: about 40 MB for Vulkan or the processor, and about 660 MB for CUDA, which includes NVIDIA's libraries.
1. Click **Download** next to a model in the list, then **Open** when it is done. Or click **Choose GGUF file** and pick a `.gguf` model, such as one LM Studio downloaded. For a model split into parts, pick the first. A model that reads images needs its `mmproj` file in the same folder.
1. Optionally click **Add adapter** and pick a LoRA adapter in GGUF form.
1. Click **Load model**, then start typing.

On a Snapdragon PC, models run on the processor. To try its Adreno graphics chip, choose **OpenCL (Adreno)** under **Settings → Graphics**. The ARM version is new. It passed its tests on an ARM server, but its speed and the Adreno engine have not been measured on a Snapdragon PC yet.

On Windows the context is set aside when a model loads, so a longer context takes effect when you reload it. The model panel offers the reload when you choose one.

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

[Opensky](docs/opensky.md) runs independently. To use a Studio vision model with it, connect to this API from Opensky.

### From other computers

Turn on **Share on this network** in Settings to let other computers use the loaded model. Settings then shows this computer's address, such as `http://studio.local:8090`, and an access key. Another MonstarX Studio finds it by itself under **Choose a model → Connect to a server**, with the model's controls as they are here; any other app uses it as an OpenAI API with the key as a Bearer token:

```bash
curl http://studio.local:8090/v1/chat/completions \
  -H 'Authorization: Bearer K7QX2-MZ9PD-4VTRH-W8NAC' \
  -H 'Content-Type: application/json' \
  -d '{"messages": [{"role": "user", "content": "Hello"}]}'
```

While the model is shared, the title bar shows how many computers are using it. Click the count to see each one and what it is doing; Settings and the menu bar list them too. Another MonstarX Studio appears under its computer's name for as long as it stays connected. Any other app appears under its computer's address for five minutes after its last request.

## How it works

The app has three main parts, each in its own process:

- **The interface** is a sandboxed web page. It has no access to files or the network and talks only to the app core, through a small typed bridge.
- **The app core** inspects model folders, manages the engine, streams replies and stores chats and settings.
- **The engine** holds the model. On a Mac it is a Python process running mlx-lm's server behind a thin wrapper, [`resources/engine/mlx_server.py`](resources/engine/mlx_server.py), which applies the adapter to every request, enforces the context limit and reports progress to the app. On Windows it is llama.cpp's `llama-server` on a private port, with the app's own API in front of it doing the same.

An agent chat adds a fourth: the **agent’s own process**, which runs the model’s tools. A command that hangs or a crash in it leaves the app and the chat untouched.

[docs/architecture.md](docs/architecture.md) covers this in detail.

## Development

To run the app from source you need [Node.js](https://nodejs.org) 22 or later:

```bash
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
npm install
npm run dev        # run the app with hot reload
```

Other scripts:

```bash
npm run check      # types, lint and unit tests
npm run build      # build the app into out/
npm run dist:mac   # package a .dmg; docs/releasing.md covers signing
npm run dist:win   # package the Windows installer, on Windows
```

The end-to-end test drives the built app through its main flow with a real engine and a real model, MLX on a Mac and llama.cpp on Windows:

```bash
MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/small-mlx-model npm run test:e2e
MXS_E2E_MODEL=C:\path\to\small-model.gguf npm run test:e2e
```

`node e2e/agent.mjs` tests agent chats in the built app. It brings its own scripted model, so it needs no engine.

`MXS_E2E_ENGINE=llama` runs the llama.cpp version on a Mac too, and `MONSTARX_STUDIO_ENGINE=llama npm run dev` runs the app that way.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how the code is organised and what a change needs before it merges, and [docs/releasing.md](docs/releasing.md) for how a release is signed and published.

## Security

- The interface runs sandboxed, with no Node access and a content security policy that blocks all network requests. Model output is rendered as Markdown without raw HTML.
- Attached files are read inside that sandbox, so a damaged or hostile document meets parsers that cannot reach the rest of the computer. Images reach the engine only as data inside the message, never as a web address it would fetch.
- The app core only reads folders you picked in a system file dialog, that are in your list of recent models, or that are in the models folder.
- An agent works only in a folder you picked, in a process of its own. Its file tools refuse paths and links that lead out of the folder, and never change Git’s own files. On a Mac its commands run in a macOS sandbox. They can still see which other programs are running and how they were started, as macOS shows that to every program. Commands get none of the app’s environment variables, where keys often are. Nothing a folder brings along, such as its own connector settings, is started. What it reads can still try to mislead the model, so it asks before anything that reaches beyond the folder.
- Connector keys and sign-ins are encrypted like access keys. The interface never sees them again once they are saved. A connector that is a program runs with everything you can do, so its command has to be confirmed outside the interface before it first starts. It never starts in the agent’s folder. Add only programs you trust.
- The engine installer and the engine itself are pinned: uv by version and SHA-256 checksum, mlx-lm by commit, and each llama.cpp build by its SHA-256 checksum. On Windows, `llama-server` listens on a private port with a key only the app knows, so no other program or web page can use it directly.
- Sharing on the network is off unless you turn it on. Then the app answers on port 8090 on every network interface, only to requests that carry the access key, compared in constant time, and passes only chat requests to the engine, which itself keeps listening on `127.0.0.1`. The traffic is plain HTTP, so share on networks you trust. Access keys are stored encrypted with the macOS keychain or Windows' data protection, and a new key locks out every computer that had the old one.
- Connecting to a server on another computer sends it your messages and attached files. If the server is another MonstarX Studio, it also gets this computer's name, so its owner can see who is connected. The app sends no other data, and follows no redirects.
- The local API listens on `127.0.0.1` only and has no password. Like `mlx_lm.server` and `llama-server`, it answers any program on this computer, and web pages open in your browser can reach it too. An allow-list for this is on the roadmap. Unload the model when you don't want it reachable.

- To find updates, a copy from GitHub contacts GitHub when it starts and every six hours. It sends nothing about you or your models. You can turn this off in Settings. Copies from the Mac App Store and the Microsoft Store are updated by their store instead.
- Studio downloads the models you choose from Hugging Face. For some models, Memory Saver’s 5, 10 and 15 GB presets download a draft model on first use. Each is pinned to a commit, and every file is checked against its published SHA-256 or Git hash before the model is moved into place.

The app collects no data about you; [PRIVACY.md](PRIVACY.md) lists everything it connects to.

To report a vulnerability, please open a private security advisory on GitHub instead of a public issue.

## Roadmap

- **Images for more models:** Gemma 4, Qwen3.5 and Mistral read images too, through mlx-vlm. Today the app shows images to the models whose mlx-lm code reads them, Qwen4 and Inkling 2.
- **Scanned documents:** PDF pages as images, for models that read them.
- **Engine versions per model:** choose any mlx-lm release, commit or pull request for a model. Today the app picks one for the architectures that need it.
- **Faster generation for more models.** Memory Saver uses draft models where there is one that helps. A fully loaded model does not use one yet.
- **Memory Saver sizes on Windows,** starting with Snapdragon PCs, whose graphics chip shares the computer's memory.
- **GGUF models on a Mac,** through llama.cpp next to MLX.
- **Local API:** an on/off switch, an origin allow-list and a list of recent requests.

## Disclaimer

MonstarX Studio is provided as is, for experiment and research purposes only. It contains no model. If you use it to run an abliterated or otherwise modified model, you do so entirely at your own risk: the author and Monstar Lab Pte Ltd accept no responsibility for that choice, for anything a model produces, or for anything anyone does with it. The full terms are in [DISCLAIMER.md](DISCLAIMER.md), and the app shows them under About.

## About

MonstarX Studio is an open-source project created by **Saad Kamal** ([GitHub](https://github.com/saadkamal), [X](https://x.com/saadkamal), [Hugging Face](https://huggingface.co/saadkamal)) at **Monstar Lab Pte Ltd**, the company behind [monstarx.com](https://monstarx.com).

## License

[MIT](LICENSE).

MonstarX Studio builds on [MLX](https://github.com/ml-explore/mlx) and [mlx-lm](https://github.com/ml-explore/mlx-lm) by Apple's machine-learning research team, [llama.cpp](https://github.com/ggml-org/llama.cpp) by ggml-org, [uv](https://github.com/astral-sh/uv) by Astral, and [Electron](https://www.electronjs.org).

Memory Saver’s draft models come from [RadixArk](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2) for Qwen4, [incoai](https://huggingface.co/incoai) for Qwen3.6 and Inkling 2 Mini, and [z-lab](https://huggingface.co/z-lab/gemma-4-26B-A4B-it-DFlash) for Gemma 4. They use the [DFlash](https://arxiv.org/html/2602.06036v1) method.
