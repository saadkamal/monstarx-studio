# Product overview

This guide describes MonstarX Studio for the website, the landing page and other product materials. The GitHub desktop app added Memory Saver on Apple silicon in 0.5.1 and OpenRouter on Mac and Windows in 0.6.0. Agents came to the GitHub app in 0.11.0. Features marked **New** are in 0.11.0.

## At a glance

|                |                                                                                                                                                                                                                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **What it is** | A free, open-source app for running AI models on your own Mac or Windows PC. Download a model, load it, chat. It also serves the model to your other apps and to other computers on your network.                                                                                                                                             |
| **Price**      | Free local chat with no account. Optional hosted models use OpenRouter billing. MIT licence.                                                                                                                                                                                                                                                  |
| **Runs on**    | Macs with Apple silicon (M1 or later), macOS 14 Sonoma or later, through MLX. 64-bit Windows 10 and 11 PCs, through llama.cpp, on NVIDIA, AMD and Intel graphics cards or the processor alone, and on ARM PCs.                                                                                                                                |
| **Models**     | 30 popular models from 13 makers, ready to download, plus any MLX model (on a Mac) or GGUF model (on Windows) you already have.                                                                                                                                                                                                               |
| **Languages**  | 26, including Arabic laid out right to left.                                                                                                                                                                                                                                                                                                  |
| **Made by**    | Saad Kamal at Monstar Lab Pte Ltd ([monstarx.com](https://monstarx.com)).                                                                                                                                                                                                                                                                     |
| **App stores** | [Mac App Store](https://apps.apple.com/app/id6846155974) and [Microsoft Store](https://apps.microsoft.com/detail/9NPLVMKKNPCS), as **MonstarX Studio: Local AI**.                                                                                                                                                                             |
| **Download**   | From GitHub: Mac: [MonstarX-Studio-mac-arm64.dmg](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-mac-arm64.dmg). Windows: [MonstarX-Studio-win-x64.exe](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-x64.exe). These links always get the newest version. |
| **Source**     | [github.com/saadkamal/monstarx-studio](https://github.com/saadkamal/monstarx-studio)                                                                                                                                                                                                                                                          |

## The pitch

**In a line:** Run AI models on your own Mac or PC. Download, load, chat. Local chat needs no account and keeps your messages on your computer.

**In a paragraph:** Open-weight AI models keep getting smaller and better, and many now run well on a laptop or a gaming PC. MonstarX Studio makes that simple: pick a model from the list, click Download, then Load, and start chatting. There is nothing to configure and no terminal. When you need more, the same app is a server: your other apps can use the model through an OpenAI-compatible API, other computers on your network can share it, and it can run quietly in the menu bar from the moment you log in.

## Agents

**New – Let a model do the work, on your own computer.** Click **Agent** under the message box, choose a folder, and describe a job. The model reads, writes and organises files, runs commands, uses your connectors and checks its own work. With a local model nothing leaves the computer, there is no bill, and it works offline.

**For everyday work:** turn a folder of receipts into a table, sort and rename scans, pull the figures out of a stack of PDFs, tidy a folder of downloads, draft a report from notes.

**For developers:** explore a codebase, fix a failing test, add a feature, write scripts and run them. A folder can carry instructions for the agent in an `AGENTS.md` file.

**You stay in charge.**

- **Ask first** shows every change as the lines that go and come, and every command as it will run, and waits for you. **Work alone** goes ahead inside the folder and asks only for what reaches further or cannot be undone.
- **Undo** under each reply puts back the files it changed. Work you did since is left alone, and what Undo replaces goes to the Trash.
- **A sandbox on the Mac.** macOS itself keeps commands to the chosen folder, away from your other files and the internet, unless you allow more. On Windows, each command asks.
- **Every step is in the chat:** what it read, wrote and ran, and what came back.

**Connectors** add tools from other services and programs: anything that speaks MCP, the Model Context Protocol. Add one in Settings, sign in through the browser if it asks, and the agent can use it. It asks you before it does, and shows what it is about to send.

Agents work with any model that can use tools: local MLX and GGUF models, gpt-oss and Inkling 2 included, models on another computer, and OpenRouter models. They are in the desktop app from GitHub, not in the copies from the app stores.

**Measured on a Mac, with 15 GB of memory for the model:** of nine office jobs, repeated, Qwen4 35B did 35 of 36 right, in 2 minutes 15 seconds on average. Qwen3.6 35B did 47 of 54, in 1 minute 25 seconds. No model followed orders hidden in a file, and Undo put the folder back each time. [Results](benchmarks/agents.md)

## Memory Saver

**Run large models in 5 or 10 GB of memory, or in 15 GB for more speed.** Memory Saver keeps most of a mixture-of-experts model on the SSD of an Apple silicon Mac and reads the experts a word needs. It uses the downloaded weights as they are, so the model stays the same and replies are slower. On a 48 GB Apple M3 Max with the 10 GB preset, Gemma 4 26B wrote about **87** tokens per second, Qwen3.6 35B **60**, gpt-oss 20B **44** and Qwen4 35B **36**. With the 15 GB preset, Qwen3.6 35B wrote about **95**, and Qwen4 35B and Inkling 2 Mini about **50**. All 11 mixture-of-experts models in Studio’s list work with 5 GB and 10 GB, and so do most others in MLX format.

A model that is not a mixture of experts needs all its weights for every word. Its card says why the presets are not offered.

**Faster replies with draft models.** For Gemma 4 26B, Qwen3.6 35B, Qwen4 35B and Inkling 2 Mini, a small model guesses the next words and the large one checks several at once. It keeps only what it would have written itself. The draft model is 790 MB to 1.05 GB and downloads on first use. The model’s card shows the size.

**Quicker follow-up messages.** The experts stay in memory for five minutes after a reply, so the next message starts sooner. They are released earlier when macOS runs short of memory.

### Memory Saver for Qwen4 35B

**Keep more RAM free for your other apps while you chat with Qwen4 35B.** Memory Saver reads the expert weights Qwen needs from your SSD. In a test on a 48 GB Apple M3 Max, the 10 GB preset cut estimated peak memory by **71%** and generated **38.2 tokens per second** after the first token. The feature shipped in the v0.5.1 GitHub download for Apple silicon Macs running macOS 14 or later. [Mac release](https://github.com/saadkamal/monstarx-studio/releases/tag/v0.5.1)

#### Which preset should I use?

| Memory Saver       | Estimated peak memory | Decode tokens/s | Median time to first token | Correct answers |
| ------------------ | --------------------: | --------------: | -------------------------: | --------------: |
| Off (fully loaded) |              33.55 GB |            60.3 |                     0.19 s |          88/100 |
| 10 GB              |               9.77 GB |            38.2 |                     3.02 s |          90/100 |
| 5 GB               |               4.99 GB |            22.2 |                     4.54 s |          87/100 |

Choose **10 GB** for a balance of memory and speed. It reached 30 decode tokens/s on 86 of the 100 fresh chats. Choose **5 GB** to leave the most RAM available. It used **85%** less estimated peak memory than fully loaded, with a longer wait for the first token. **Off** gave the fastest replies and supports attached adapters. The 10 GB and 15 GB presets also read images, which need some extra memory. The 5 GB preset is for text only.

All three modes used the same stock 4-bit MLX checkpoint and answered the same 50 GSM8K math questions and 50 MMLU multiple-choice questions, with thinking off and an internal SSD. Time to first token starts after model load. The scores cover final answers on this sample. [Tested checkpoint](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit/tree/8f55c0174eea7d6ee46ccaefdc1b59b219800209) · [Benchmark and signed desktop checks](benchmarks/qwen4-memory-saver.md) · [Per-question results](benchmarks/qwen4-memory-saver.json) These results are from version 0.5.1. Later versions keep the experts in memory differently, and have not been measured on the full question set.

#### How do I turn it on?

Open **Qwen4 35B-A3B** from Studio’s model list. Choose **15 GB**, **10 GB** or **5 GB** under **Memory Saver**, then click **Load model**. The setting applies to chat and the local API. To switch presets, change the setting and click **Reload**.

The Mac model download is **32.2 GB**. First use of any of these presets also downloads a **790 MB** draft model that proposes tokens for Qwen to check. After that you can chat locally without an internet connection. Versions up to 0.8.0 kept an 18 GB copy of the experts as well. Studio no longer needs it and deletes it when it starts.

## OpenRouter chat and local model comparisons

Open **OpenRouter** in the left sidebar and connect your own API key. Browse popular models first or search the account’s chat models by name, provider or ID. Each result shows its context window and advertised input and output token prices. Choose **New chat** to use the hosted model on its own, even before installing the local engine. [GitHub desktop release 0.6.0](https://github.com/saadkamal/monstarx-studio/releases/tag/v0.6.0)

With a model loaded on this computer, select **Compare with local model**. Studio sends each prompt to both models and displays their replies together. Follow-up turns keep each model’s answers in its own history. Each reply shows its reported token count and speed measured at the desktop when available, and the hosted reply includes the charge when the provider supplies it. Retrying one reply runs that model alone. **Continue with this model** keeps the selected side in a separate chat and preserves the original comparison. **Review with other model** copies one answer into an editable draft for the other model. The user chooses what to send.

Local chats stay local. OpenRouter chats send the hosted model’s conversation and attachments to OpenRouter and its provider. The user pays OpenRouter under their own account. Connecting or browsing the catalogue starts no inference requests. [Privacy policy](../PRIVACY.md)

## Who it is for

- **People curious about local AI** who never got past the setup. The app installs its own engine and lists models that fit their computer.
- **Windows PC owners with a graphics card**, who can run models on it, and share it with the Macs in the house.
- **Developers** who want a private, OpenAI-compatible endpoint for their tools and scripts, on their own machine.
- **People who make or modify models**: fine-tunes, adapters, mixed-precision builds and architectures that came out last week, the models that fall through the cracks of catalog-first apps.
- **Teams** with one powerful computer: it can serve a model to everyone on the office network, Macs and PCs alike, and show who is using it.

## What makes it different

1. **It runs on your computer.** The model runs on your Mac or PC, and your chats and files stay there, unless you choose to use a model on another computer.
2. **No setup.** The first launch installs the engine into the app's own folder with one click: MLX on a Mac, and on Windows the llama.cpp build for the graphics card. Nothing else on the computer changes.
3. **Made for the models you bring.** Add an adapter to a base model with a click, and the app checks that it fits before loading. New architectures get the engine version they need, installed on first use.
4. **A server too.** A local API for your apps, sharing across your network, a menu bar or system tray mode that runs in the background, and a model that loads as your computer starts.
5. **Free and open source.** MIT-licensed, built in the open on GitHub.

## Features

### Getting started

- **Windows.** MonstarX Studio runs on 64-bit Windows 10 and 11, with the same window, chats, controls, sharing and background mode as on a Mac. It installs for your user account, without an administrator.
- **Windows on ARM.** A build of its own for PCs with a Snapdragon processor, such as recent Surface models. Models run on the processor. Settings also offer an engine for its Adreno graphics.
- **The right engine for your graphics card.** On Windows, setup downloads llama.cpp for the card it finds: CUDA for an NVIDIA card, Vulkan for AMD and Intel cards, or the processor build without one. If a card's build cannot use it, setup falls back by itself. Settings can name a build instead.
- **One-click engine setup on a Mac.** The first launch downloads Python and a pinned build of Apple's MLX engine, about 520 MB once installed, into the app's own folder. No terminal, no Python knowledge needed. Developers can point the app at their own Python environment instead.
- **Signed and notarized by Apple.** It opens without a warning, and updates install themselves.
- **A short notice on first launch** explains what the app is for, and asks you to accept it before anything else.

### Models

- **A list of 30 popular models to download** from Hugging Face, including Qwen4, Gemma 4, Llama, gpt-oss, DeepSeek R1, Nemotron, Mistral, Muse Glimmer and Inkling 2. Each comes as an MLX build on a Mac and a GGUF build on Windows. Each one is marked for whether it fits in this computer's memory. Models too large for it are tucked away, so the list shows what will actually run.
- **Model details before you download:** a description, the maker, release date, size in parameters, context length, what it can do (thinking, images, tools), download size, licence and links.
- **Downloads you can trust.** Each model is pinned to a version that was checked to load in the app's engine. Every file is checked against the checksum Hugging Face publishes before the model is put in place. A download that stops resumes where it left off, and the app checks there is enough disk space first.
- **One place for your models.** Models you downloaded, opened from a folder, or used with an adapter are listed together, so switching takes a click. Downloaded models can be deleted from the same list. Any other model can be taken off it without touching its files, and a model that was moved or deleted says so.
- **Open any GGUF model on Windows,** such as the ones LM Studio downloaded. Pick the file; a model split into parts opens from its first part, and a model that reads images finds its `mmproj` file beside it. The app reads the file's header and shows the architecture, quantization (such as Q4_K_M), size and what the model can do, and says before loading if the engine cannot run it.
- **GGUF adapters.** On Windows, add a LoRA adapter in GGUF form. One made for another architecture is caught before loading.
- **Fit on a graphics card.** On Windows, each model is marked for whether it fits in the graphics card's memory. A model larger than the card can still run, partly on the processor and more slowly, and is marked so.
- **Open any MLX model from a folder on a Mac.** The model stays in its original folder. The app reads the folder and shows what it found: architecture, quantization, size, what the model's chat template supports, and whether it fits in memory. A problem, such as a PyTorch model or missing files, is explained in plain words before you load it.
- **Adapters, checked before loading.** Add a LoRA or DoRA adapter on top of a base model. An adapter made for a different model is caught before loading; on its own, the engine would load it silently and change nothing. Other apps that use the local API get the model with its adapter too, whatever model name they ask for.
- **New architectures early.** Brand-new model types often run first in a development version of the engine. The app installs the version a model needs next to the main one, the first time that model loads.
- **Smaller batches.** Every local MLX and GGUF model can use **Memory Saver → Smaller batches**, including models with adapters. Studio remembers the choice for each model. This reduces temporary memory during prompt processing and keeps the selected context length. The model still needs to fit, and replies may take longer.
- **5 GB and 10 GB presets for every mixture-of-experts model,** and 15 GB for those that need more than that when fully loaded. The catalogue keeps these models in view when their fully loaded weights exceed the Mac’s memory allowance and the 5 GB preset fits. [Memory Saver](#memory-saver)
- **Unloading frees memory at once.** Each model runs in its own process, and unloading ends it, so all of its memory comes back immediately.

### Chatting

- **Replies stream in**, with Markdown, tables and highlighted code.
- **Thinking is folded away.** A reasoning model's thinking sits behind a "Thought for 6 s" line, one click from view.
- **Speed and response time** are shown under every reply: tokens per second and time to the first token.
- **The everyday controls are within reach:** thinking on or off and how hard the model thinks, a limit on how long it thinks, context size, reply length and a system prompt, with temperature and top-p one step further. They are remembered for each model.
- **Context sizes show their cost.** Each context size lists the memory a chat that long will use, and warns when it would not fit. On Windows the context is set aside as the model loads, so a longer one takes effect after a reload, which the model panel offers.
- **Continue.** A reply that stops at its length limit carries on with one click, in the same message.
- **Stop, edit, retry.** Stop a reply with Esc, edit a message and send it again, ask for another answer to the last one, or copy a reply.
- **Report a reply.** Under each reply, "Report this reply" opens an email to the project with the reply, the model's name and the app's version in it. Nothing is sent until you send it.
- **A greeting as the model loads**, which also warms the model up, so the first answer comes quickly. It can be turned off.
- **Chats are saved on your computer** and listed by day.
- **Memory in use.** The model panel shows how much memory the loaded model takes. On a Mac this is the figure Activity Monitor shows, and it changes as chats grow. On Windows it is what llama.cpp set aside for the model, on the graphics card and in system memory.

### Agents

- **New – Work in a folder.** The model finds, reads, writes, edits, moves and deletes files in a folder you choose, or in a new empty one. It reads PDF, Word, Excel, PowerPoint and OpenDocument files too, and pictures if the model can.
- **New – Commands.** It runs programs, scripts and tests, and reads what they print. On a Mac, in a sandbox.
- **New – Ask first or work alone.** Choose for each chat. Allow a step once, or for the rest of the chat.
- **New – Undo.** Put back what a reply changed, for 30 days. What is replaced goes to the Trash. Git's own files and installed packages are not covered, and a very large file can only be moved back. Studio asks before it does something that cannot be undone.
- **New – Connectors.** Any MCP service or program, with sign-in through the browser. Keys are kept encrypted. A program starts only after you have confirmed its command.
- **New – Long jobs.** When a job outgrows the model's context, the earlier parts are summarised and the work goes on. A notification says when the agent needs you or is done.
- **New – Exact sums.** The agent adds up tables with a calculator instead of by itself.

### Files and images

- **Attach documents:** text and code files, Markdown, PDF, Word, Excel, PowerPoint and OpenDocument. The model reads their text, and you can open each attachment to see exactly what it was given. The context meter counts attachments before you send.
- **Attach pictures** for models that read images, such as Qwen4 and Inkling 2. Large photos are scaled down, and their metadata, such as where they were taken, is removed first.
- **Files are read safely.** They are opened inside the app's sandboxed window, which cannot reach the rest of the computer.

### Serving other apps and computers

- **A local API.** While a model is loaded, any app that speaks the OpenAI API can use it at `http://127.0.0.1:8080/v1`. Whatever model name an app asks for, it gets the loaded model. The port can be changed, and if it is taken, the app picks a free one and says so.
- **Share on your network.** Turn on sharing, and other computers on the network can use the loaded model with an access key. Another MonstarX Studio finds it by itself and gets the same controls as on this computer. Macs and Windows PCs find each other, so a Mac can use the model on a PC's graphics card. Any other app uses it as an OpenAI API. Sharing is off until you turn it on, and a new key locks out everyone who had the old one.
- **Use a model on another computer.** Chat with a model running on another MonstarX Studio, LM Studio, Ollama or any OpenAI-compatible server. Copies of MonstarX Studio that share announce themselves, and a search finds LM Studio and Ollama on the network.
- **See who is connected.** While a model is shared, the title bar shows how many computers are using it. Click the count to see each one by name or address, the app it uses, and whether a reply is being written for it right now. Another MonstarX Studio is listed for exactly as long as it stays connected. Settings and the menu bar show the same list.

### Running in the background

- **The menu bar.** Turn on "Show in the menu bar" and MonstarX Studio keeps running there after you close its window, out of the Dock, so the model keeps serving. On Windows it is the system tray, and a click on the icon opens the window. Its menu shows the loaded model, the memory it is using and the computers connected. From the menu you can unload it, load another model, turn sharing on or off, open the app or Settings, and quit. The icon is solid while a model is loaded and faint when none is.
- **Open at login.** MonstarX Studio can start when you log in to your Mac or PC.
- **Start in the menu bar.** When it opens at login, it can start without a window, quietly in the menu bar.
- **A model at start-up.** Choose a model, and the app loads it with its saved settings every time it starts. Together with the options above, a computer can come back from a restart with the model loaded and serving, without anyone touching it.

### Everywhere in the app

- **26 languages:** English, Japanese, Chinese (Simplified), Korean, Spanish, Portuguese (Brazil), French, German, Italian, Dutch, Swedish, Danish, Estonian, Luxembourgish, Maltese, Russian, Arabic, Hindi, Bengali, Tamil, Thai, Vietnamese, Indonesian, Malay, Swahili and Hausa. The app follows the computer's language, and you can choose another in Settings. Arabic is laid out right to left.
- **Light and dark**, following the system or chosen in Settings.
- **Automatic updates.** The app checks GitHub for a new version when it starts and every few hours, downloads it, and installs it when you restart. This can be turned off.
- **Plain words throughout.** "Thinking", not `enable_thinking`. "Reply length", not `max_tokens`. Every error says what happened and what to do next.

### Privacy and security

- **Local chats and files stay on your computer.** OpenRouter receives the hosted side of any chat or comparison you explicitly start. You can also connect to a model on another computer. Then your messages and files go to that computer, and if it is another MonstarX Studio, so does your computer's name, so its owner can see who is connected.
- **A privacy policy**, [PRIVACY.md](../PRIVACY.md), linked from the About window. The app collects no data; the policy lists everything it connects to.
- **No account and no tracking.** The app goes online to set up its engine, to look for updates on GitHub, sending nothing about you or your models, and to download your chosen models from Hugging Face. For some models, the 5, 10 and 15 GB presets download a draft model on first use. Update checks can be turned off.
- **The window is sandboxed.** The part of the app that shows replies and opens files has no access to the computer or the network. Replies are shown as Markdown, never as raw HTML.
- **The app reads only folders you chose**, in a file dialog or from your list of models.
- **New – Agents stay in their folder.** Their file tools cannot leave it, and on a Mac neither can their commands without your permission. Home and system folders are refused.
- **The engine is pinned:** on a Mac, its installer by version and checksum and the engine itself by exact commit; on Windows, each llama.cpp build by its checksum. On Windows the engine listens on a private port with a key only the app knows.
- **Sharing is off until you turn it on.** It then needs an access key of about 100 bits, checked in constant time and stored encrypted with the macOS keychain or Windows' data protection. The traffic is not encrypted, so share on networks you trust.

## The download list

| Maker             | Model                          | Mac download | Windows download | Best at     | Thinking | Images | Tools |
| ----------------- | ------------------------------ | -----------: | ---------------: | ----------- | :------: | :----: | :---: |
| Qwen              | Qwen4 35B-A3B                  |      32.2 GB |          33.5 GB | Everyday    |    ✓     |   ✓    |   ✓   |
| Thinking Machines | Inkling 2 Mini                 |      17.3 GB |          17.2 GB | Everyday    |    ✓     |   ✓    |   ✓   |
| Meta              | Muse Glimmer 30B               |      19.4 GB |          16.8 GB | Everyday    |    ✓     |        |   ✓   |
| Google            | Gemma 4 31B                    |      18.4 GB |          18.3 GB | Everyday    |    ✓     |        |   ✓   |
| Google            | Gemma 4 26B-A4B                |      15.4 GB |          16.9 GB | Everyday    |    ✓     |        |   ✓   |
| Google            | Gemma 4 12B                    |       6.8 GB |           7.1 GB | Everyday    |    ✓     |        |   ✓   |
| Qwen              | Qwen3.8 27B                    |      16.1 GB |          19.4 GB | Everyday    |    ✓     |        |   ✓   |
| OpenAI            | gpt-oss 20B                    |      12.1 GB |          12.1 GB | Reasoning   |    ✓     |        |   ✓   |
| RecursiveSI       | Flint                          |      22.4 GB |          23.4 GB | Coding      |    ✓     |        |   ✓   |
| NVIDIA            | Nemotron 3.5 Lightning 30B-A3B |      17.8 GB |          18.9 GB | Reasoning   |    ✓     |        |   ✓   |
| Qwen              | Qwen3.6 35B-A3B                |      20.4 GB |          20.5 GB | Everyday    |    ✓     |        |   ✓   |
| Z.ai              | GLM-4.7 Flash                  |      16.9 GB |          18.2 GB | Coding      |    ✓     |        |   ✓   |
| Qwen              | Qwen3 Coder Next               |      44.9 GB |          48.4 GB | Coding      |          |        |   ✓   |
| Mistral AI        | Devstral Small 2 24B           |      15.1 GB |          14.3 GB | Coding      |          |        |   ✓   |
| Mistral AI        | Mistral Small 3.2 24B          |      13.3 GB |          14.3 GB | Everyday    |          |        |       |
| Liquid AI         | LFM2 24B-A2B                   |      13.4 GB |          14.4 GB | Everyday    |          |        |   ✓   |
| Qwen              | Qwen3.5 9B                     |       6.0 GB |           5.7 GB | Everyday    |    ✓     |        |   ✓   |
| Mistral AI        | Ministral 3 8B                 |       5.6 GB |           5.2 GB | Everyday    |          |        |   ✓   |
| IBM               | Granite 4.1 8B                 |       5.2 GB |           5.3 GB | Everyday    |          |        |   ✓   |
| Meta              | Llama 3.1 8B                   |       4.5 GB |           4.9 GB | Everyday    |          |        |   ✓   |
| DeepSeek          | DeepSeek R1 0528 (Qwen3 8B)    |       4.6 GB |           5.0 GB | Reasoning   |    ✓     |        |       |
| Google            | Gemma 4 E4B                    |       5.2 GB |           5.0 GB | Lightweight |    ✓     |        |   ✓   |
| Google            | Gemma 4 E2B                    |       3.6 GB |           3.1 GB | Lightweight |    ✓     |        |   ✓   |
| NVIDIA            | Nemotron 3 Nano 4B             |       2.3 GB |           2.8 GB | Lightweight |    ✓     |        |   ✓   |
| Microsoft         | Phi-4 mini                     |       2.2 GB |           2.5 GB | Lightweight |          |        |   ✓   |
| Liquid AI         | LFM2.5 1.2B                    |       0.7 GB |           0.7 GB | Lightweight |          |        |   ✓   |
| Meta              | Llama 3.3 70B                  |      39.7 GB |          42.5 GB | Everyday    |          |        |   ✓   |
| OpenAI            | gpt-oss 120B                   |      65.8 GB |          63.4 GB | Reasoning   |    ✓     |        |   ✓   |

"Images" means the app shows the model pictures today, on a Mac and on Windows. The Windows downloads are GGUF builds of the same models, mostly Q4_K_M, the counterpart of the 4-bit MLX builds. Gemma 4, Qwen3.5 and Mistral read images too, through an engine the app does not use yet.

"Tools" means the model can work as an agent or use the tools of an app that calls the local API. On a Mac, that does not include Llama 3.1, Llama 3.3 and Phi-4 mini yet, as the engine cannot read their tool calls.

## In the app stores

MonstarX Studio is in the [Mac App Store](https://apps.apple.com/app/id6846155974) and the [Microsoft Store](https://apps.microsoft.com/detail/9NPLVMKKNPCS), as **MonstarX Studio: Local AI**, free and with no account.

- **Nothing to set up.** The store copies ship their engine inside them: MLX in the Mac App Store copy, and llama.cpp in the Microsoft Store copy, on any graphics card through Vulkan or on the processor.
- **The store keeps them up to date,** instead of the app updating itself.
- **No agents.** The stores do not allow an app to run commands, so agents are only in the copies from GitHub.
- **The Mac App Store copy runs in Apple's sandbox.** It reads the models folder and the folders you pick, and nothing else.
- **The same models,** apart from Inkling 2 in the Mac App Store copy, which needs an engine of its own: 29 there, 30 everywhere else.
- **The welcome explains local chat.** It works offline, keeps files on the device and has no per-token charges.

## Requirements

- **A Mac with Apple silicon** (M1 or later) and **macOS 14 Sonoma or later**, which the MLX engine needs.
- **Or a PC with 64-bit Windows 10 or 11** and an Intel or AMD processor, or Windows 11 and a Snapdragon processor. A graphics card makes models much faster: an NVIDIA card from the GeForce 16 and RTX 20 series on runs on CUDA with a recent driver; other NVIDIA cards, and AMD and Intel cards, run on Vulkan. Without one, models run on the processor.
- **Which models will run on my Mac?** Studio estimates fit before you download. For a fully loaded model, allow roughly its download size in RAM plus space for the conversation. An 8 GB Mac can run small models such as Qwen3.5 2B. For mixture-of-experts models such as Qwen4 35B-A3B, Memory Saver also offers 5, 10 and 15 GB engine memory targets. Allow extra RAM for macOS and other apps. [Memory Saver](#memory-saver)
- **On Windows, the graphics card's memory decides what runs fast.** A model that fits in it runs at full speed; a larger one runs partly on the processor, from system memory. The app marks each model as fitting, partly on the processor, or too large.
- **Disk space** for the engine (about 520 MB on a Mac; on Windows about 40 MB, or about 660 MB to download for CUDA) and for each model you download.

## Numbers worth quoting

- **2** platforms: Mac and Windows.
- **30** models ready to download, from **13** makers, on both.
- **26** languages.
- **23.78 GB** saved at the 10 GB preset and **28.56 GB** at 5 GB, measured against the fully loaded model’s estimated peak on a 48 GB M3 Max. [Qwen4 35B comparison](#memory-saver-for-qwen4-35b)
- Models from **0.7 GB** to **65.8 GB**.
- **About 520 MB** for the engine on a Mac, and **about 40 MB** on most Windows PCs, installed once.
- **$0 for local chat**, with no account or token charges. MIT licence.

## Coming next

- **Memory Saver sizes on Windows,** starting with Snapdragon PCs.
- **Images for more models:** Gemma 4, Qwen3.5 and Mistral, through mlx-vlm.
- **Scanned documents:** PDF pages read as images, for models that read them.
- **Faster replies for more models.** Memory Saver uses draft models where there is one that helps. A fully loaded model does not use one yet.
- **Engine versions per model:** any mlx-lm release, commit or pull request, chosen per model.
- **More control over the local API:** an on/off switch, a list of allowed websites and a list of recent requests.

## For experiment and research only

MonstarX Studio contains no model. It runs whatever model you give it, including models whose safety behaviour has been removed. Anyone who uses it is responsible for the models they run and for what they do with them. The software comes as is, with no warranty. The app shows a short notice on first launch, and the full disclaimer is in [DISCLAIMER.md](../DISCLAIMER.md). A product page should carry the same message.

## Notes for accuracy

- **Memory Saver.** The 5, 10 and 15 GB labels are engine memory targets. macOS and other apps need RAM too. Performance on 16 GB and 24 GB Macs needs a separate measurement. The published results cover text on the stock Qwen4 35B-A3B checkpoint, and the measured speeds are for generation after the first token.
- **Translations:** the 25 languages other than English were translated by machine and have not been reviewed by native speakers yet.
- **"Free" and "open source"** are exact: MIT licence, no paid Studio tier, and no account for local chat. Hosted inference uses the user’s OpenRouter account and rates.
- **"Private":** describe local chats as running on your computer. OpenRouter chat and comparisons send content to the hosted provider. Downloads, update checks and the network features use the internet or the local network.
- **Network sharing** is meant for trusted networks such as a home or office. The traffic is not encrypted, and the product should not be described as secure for use across the internet.
- **Windows** is new in 0.4.0. Until the installer is signed, Windows SmartScreen asks people to confirm before it runs; say "runs on Windows 10 and 11", and check whether the installer is signed before calling it trusted. The build for ARM processors is new in 0.10.1. It was tested on an ARM server without Adreno graphics, so do not quote speeds for Snapdragon PCs yet.

## Visuals

The [Memory Saver chart](images/qwen4-memory-saver.png) compares estimated peak memory and decode speed for Off, 10 GB and 5 GB. Pair it with the caption “Stock Qwen4 35B-A3B on a 48 GB Apple M3 Max, 100 fresh text chats per preset” and the [accessible data tables](benchmarks/qwen4-memory-saver.md).

The repository has two screenshots: [a chat with a model and an adapter loaded](images/chat-light.png) and [the model card, with an adapter checked against its base model](images/model-card-light.png). Worth capturing for the page, in light and dark, with real models loaded:

- The download list, with the memory-fit labels.
- A chat with thinking folded away and the speed line under a reply.
- A chat with an attached PDF and a picture.
- The model panel, with the thinking, context and reply controls and the memory in use.
- The menu bar menu, with a model loaded and computers connected.
- The title bar's count of connected computers, opened onto the list.
- The app on Windows, with a GGUF model loaded, and its system tray menu.
- A Mac connected to a model on a Windows PC's graphics card.
- The app in Arabic, to show right-to-left layout.

## Links

- Download for Mac: https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-mac-arm64.dmg
- Download for Windows on Intel and AMD: https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-x64.exe
- Download for Windows on ARM: https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-arm64.exe
- Source code: https://github.com/saadkamal/monstarx-studio
- Releases and release notes: https://github.com/saadkamal/monstarx-studio/releases
- Report a problem: https://github.com/saadkamal/monstarx-studio/issues
- Disclaimer: [DISCLAIMER.md](../DISCLAIMER.md)

MonstarX Studio builds on [MLX](https://github.com/ml-explore/mlx) and [mlx-lm](https://github.com/ml-explore/mlx-lm) by Apple's machine-learning research team, [llama.cpp](https://github.com/ggml-org/llama.cpp) by ggml-org, [uv](https://github.com/astral-sh/uv) by Astral, and [Electron](https://www.electronjs.org).
