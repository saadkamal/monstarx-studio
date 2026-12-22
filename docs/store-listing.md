# Store listings

The text for the Mac App Store and the Microsoft Store, field by field, ready to paste. Each field is within its store's limit; the limits are noted. Keep the listings in step with the app: they may claim only what the store copies do.

What the store copies do differently from the copies on GitHub is in [releasing.md](releasing.md#the-app-stores). The ones that matter here:

- Each ships its engine. The Mac App Store copy runs **MLX** models with the MLX engine inside it, as the Mac copy from GitHub does. The Microsoft Store copy runs **GGUF** models with the llama.cpp build inside it: Vulkan on any graphics card, or the processor.
- Neither installs another engine, so Inkling 2, which needs an engine of its own, is not in the Mac App Store copy's list: it offers 29 models, where the other copies offer 30.
- The store updates them.

## Why these words

These were chosen from research done in December 2026: store search suggestions, rankings and Google Trends.

- **"Local AI" is the most searched term** for this kind of app, about twice "LM Studio" worldwide. It goes in the name. After it come "local LLM", "offline AI", "private AI" and "on-device AI", which the subtitle and keywords cover.
- **On the Mac App Store**, one app leads almost every term, with about 2,000 ratings. Everything after it has a few hundred ratings or fewer. Long-tail terms are within reach: "local llm", "llm studio", "local ai server", "mlx".
- **On the Microsoft Store**, no local AI app has more than about 50 ratings. A name that matches the search ranks with none.
- **Developer Tools** is the primary category in both stores. New apps chart there with no ratings at all. In Productivity, they compete with the big cloud chat apps.

What the listings never use:

- **Other apps' and companies' names** in the name, subtitle or keywords: ChatGPT, OpenAI, Ollama, LM Studio and so on. Both stores forbid it.
- **Model names** in the keywords. They are trademarks. The description may name the models the app runs, as plain fact.
- **"Uncensored", "abliterated" or "unfiltered"** anywhere a reviewer sees. Both stores test what a listing promises, and those words invite rejection under their rules on objectionable content and AI output.
- **Prices**, or the word "free", in the name, subtitle, keywords or screenshots.

## Name

**MonstarX Studio: Local AI** (25 characters), in both stores. The app itself keeps the name MonstarX Studio, which both stores allow when the names are close.

In Partner Center, reserve **MonstarX Studio** too. Microsoft's rule 10.1.1 asks for names without descriptive words. Approved apps use them all the same, but if certification objects, resubmit under the plain name. The description and keywords still carry the search terms.

## Mac App Store

| Field              | Text                                                                                                | Limit          |
| ------------------ | --------------------------------------------------------------------------------------------------- | -------------- |
| Name               | MonstarX Studio: Local AI                                                                           | 30             |
| Subtitle           | Private offline LLM chat & API                                                                      | 30             |
| Keywords           | `mlx,model,assistant,chatbot,server,device,run,pdf,document,open,source,privacy,reasoning,code,mac` | 100 bytes (97) |
| Primary category   | Developer Tools (matches `LSApplicationCategoryType` in the app)                                    |                |
| Secondary category | Productivity                                                                                        |                |
| Support URL        | https://github.com/saadkamal/monstarx-studio/issues                                                 |                |
| Marketing URL      | https://github.com/saadkamal/monstarx-studio                                                        |                |
| Privacy policy URL | https://github.com/saadkamal/monstarx-studio/blob/main/PRIVACY.md                                   |                |
| Copyright          | 2026 Monstar Lab Pte Ltd                                                                            |                |

The keywords leave out words Apple already indexes from the name, subtitle, categories and company: monstarx, studio, local, ai, private, offline, llm, chat, api, developer, tools, productivity, monstar, lab. Each word also matches in phrases with them: "device" makes "on-device ai", "open" and "source" make "open source llm", "server" makes "local ai server". "mac" can go first if a reviewer objects to it.

**Promotional text** (170; it can change at any time and is not searched):

> Your own AI on your Mac: download a model, chat offline and keep those conversations on your computer. Open source, with no account and nothing to set up.

**Description** (4,000):

> Run AI models on your own Mac, privately. Download a model, load it and chat. There's no account and no subscription, and what you write to a model on your Mac stays on your Mac.
>
> MonstarX Studio is open source. Choose from 29 popular open models, including Qwen, Gemma, Llama, gpt-oss, DeepSeek R1, Mistral and Phi, each checked to load in the app, and keep chatting without an internet connection once a model is downloaded.
>
> PRIVATE BY DESIGN
> • Models run on your Mac with MLX, Apple's engine for machine learning on Apple silicon.
> • What you write to these models, and the files you attach, stay on your Mac.
> • No account, no analytics, no tracking.
>
> PICK A MODEL, THEN CHAT
> • See which models fit in your Mac's memory before you download them.
> • Downloads continue where they stopped, and every file is checked against the checksum Hugging Face publishes.
> • Open MLX models of your own, from Hugging Face or of your making.
> • Add a LoRA adapter, checked against its model before it loads.
>
> CHAT THE WAY YOU WORK
> • Replies stream in with formatting and highlighted code, and show their speed.
> • Reasoning models show their thinking, folded away until you want it, and you can limit how long they think.
> • Attach PDFs, Word, Excel and PowerPoint files, text and code. Models that read images take pictures too.
> • Thinking, context, reply length and a system prompt, remembered for each model.
>
> HOSTED MODELS, ONLY IF YOU WANT THEM
> • Connect your own OpenRouter API key to chat with hosted models, or compare one with the model on your Mac, side by side.
> • Messages and attachments in those chats go to OpenRouter and its provider, and any charges to your OpenRouter account. Nothing is sent until you connect a key and send a message there.
>
> FOR YOUR APPS AND YOUR NETWORK
> • A local OpenAI-compatible API, so your apps, scripts and coding tools can use the loaded model.
> • Share a model with your other computers, Macs and PCs alike, protected by an access key, and see who is connected.
> • Use a model on another computer on your network.
> • Lives in the menu bar, and can open at login and load a model by itself.
>
> AND
> • 26 languages, with Arabic laid out right to left.
> • Open source, under the MIT license.
>
> Models can be wrong, and some give offensive or harmful replies, so check anything important. You can report a reply from inside the app.
>
> Requires a Mac with Apple silicon and macOS 14 or later. Models need memory: 8 GB runs the smallest, and 16 GB or more runs most of the list.

**What's new**, for the first version:

> The first release in the Mac App Store.

**What's new**, for 0.9.0 in the Mac App Store, when it replaces a published version:

> Run large mixture-of-experts models, such as Gemma 4 26B, Qwen3.6 35B and gpt-oss, in 5 GB or 10 GB of memory. Choose a size under Memory Saver on the model's card. Studio reads the parts it needs from your SSD, so replies are slower than with the full model in memory.
>
> Some models also get a small draft model that makes their replies faster. It downloads on first use.

If the previous published version predates 0.8.0, also include the following change, in either store.

> Choose Smaller batches under Memory Saver to use less temporary memory with any local model, including models with adapters. Studio remembers your choice for each model. The full model still needs to fit in memory, and replies may take longer.

If the previous published version predates 0.7.1, also include the relevant changes below.

> Remove a model you opened from a folder from the list, even after its folder is gone.
>
> Connect your own OpenRouter API key to chat with hosted models, or compare one with a model on your computer. Messages and attachments in those chats go to OpenRouter and its provider, and any charges to your OpenRouter account. Chats with models on your computer stay on it.

**App Privacy:** Data Not Collected. A reported reply is an email the user chooses to send, which Apple's definition of collection leaves out.

**Age rating:** answer the questionnaire for what any model can produce, not for the models in the list. Expect 18+, as other apps that run models of the user's choice are rated.

**Notes for App Review:**

> MonstarX Studio runs AI models on this Mac. No account or sign-in is needed.
>
> To try it: open Models in the sidebar, click Download next to "LFM2.5 1.2B" (0.7 GB, the smallest), then Open, then Load model, and type a message.
>
> The app runs models with MLX, Apple's machine learning framework. Its engine, Python with the mlx and mlx-lm packages, ships inside the app in Contents/Resources/python, with every module compiled ahead of time. It runs as a child process in the app's sandbox, signed with the inherit entitlement. The app downloads no code: models are data files (weights) from Hugging Face, each pinned to a version and checked against its published checksum, and no code that comes with a model is run.
>
> Network: the app downloads models from huggingface.co. It also answers programs on this Mac through a local API at 127.0.0.1:8080, and, only if the user turns on sharing in Settings, other computers on the local network that have an access key; it then announces itself over Bonjour.
>
> Optional: people who have an OpenRouter account can connect their own API key to chat with hosted models. The app says that prompts and attachments go to OpenRouter and its provider, and sends nothing there until a key is connected and a message is sent in that chat. The app sells nothing and needs no key: everything else works without one.
>
> Reporting: under each reply, "Report this reply" opens an email to us with the reply in it.

## Microsoft Store

| Field                   | Text                                                              | Limit |
| ----------------------- | ----------------------------------------------------------------- | ----- |
| Product name            | MonstarX Studio: Local AI (reserved), or MonstarX Studio          | 256   |
| Category                | Developer tools (no subcategory)                                  |       |
| Privacy policy URL      | https://github.com/saadkamal/monstarx-studio/blob/main/PRIVACY.md |       |
| Website                 | https://github.com/saadkamal/monstarx-studio                      |       |
| Support contact         | support@monstarx.com                                              |       |
| Copyright and trademark | Copyright © 2026 Monstar Lab Pte Ltd                              |       |

**Short description** (1,000; about 270 show before "More"):

> Run AI models such as Qwen, Gemma, Llama and gpt-oss on your own PC. Chat offline, keep those chats on your computer and serve the model to your apps through a local OpenAI-compatible API. Uses NVIDIA, AMD or Intel graphics. Free, open source, no account.

The short description may name models: Microsoft searches listing text, and "qwen", "gemma" and "gpt oss" are among its suggestions with weak results.

**Description** (10,000; plain text, no links):

> MonstarX Studio runs AI models on your own PC. Pick a model, download it and start chatting: there is no account, no subscription and nothing to configure, and what you write to a model on your PC stays on your PC. Once a model is downloaded, it works offline.
>
> MonstarX Studio uses generative AI. Models run on your PC and can give wrong, offensive or harmful answers, so check anything important. To report a reply, point at it and choose Report this reply.
>
> Choose from 30 popular open models, including Qwen, Gemma, Llama, gpt-oss, DeepSeek R1, Mistral, Nemotron and Phi. Each is marked for whether it fits in your graphics card's and your computer's memory, and each is checked to load in the app. Downloads continue where they stopped, and every file is checked against the checksum Hugging Face publishes. You can also open GGUF model files of your own, including models split into parts and models that read images, and add a LoRA adapter, which is checked against its model before it loads.
>
> Models run on your graphics card through Vulkan, on NVIDIA, AMD and Intel cards alike, or on the processor when there is no card.
>
> Replies stream in with formatting and highlighted code. Reasoning models show their thinking, folded away until you want it. Attach PDFs, Word, Excel and PowerPoint files, text and code, and pictures for models that read images.
>
> While a model is loaded, any app that speaks the OpenAI API can use it through the local API, so your scripts and coding tools can work with it. You can share the model with your other computers, PCs and Macs alike, protected by an access key, and use a model on another computer on your network.
>
> If you want hosted models as well, connect your own OpenRouter API key to chat with them, or compare one with the model on your PC, side by side. Messages and attachments in those chats go to OpenRouter and its provider, and any charges to your OpenRouter account.
>
> MonstarX Studio can stay in the system tray, start when you sign in and load a model by itself. It speaks 26 languages, and it is open source under the MIT license.

**Product features** (up to 20, 200 characters each, no bullets):

1. Runs AI models on your own PC: no account, no subscription, and what you write to them stays on your computer
2. 30 popular models to download, including Qwen, Gemma, Llama, gpt-oss, DeepSeek R1, Mistral, Nemotron and Phi
3. Works offline once a model is downloaded
4. Uses your graphics card through Vulkan, on NVIDIA, AMD and Intel alike, or the processor when there is none
5. Shows which models fit in your graphics card and memory before you download them
6. Downloads are checked against Hugging Face's checksums and continue where they stopped
7. Reasoning models show their thinking, folded away until you want it
8. Attach PDF, Word, Excel and PowerPoint files, text and code, and images for models that read them
9. A local OpenAI-compatible API for your apps, scripts and coding tools
10. Share a model with your other computers on the network, PCs and Macs alike, protected by an access key
11. See who is connected, and keep the app running in the system tray
12. Start when you sign in and load a model by itself
13. Open GGUF model files of your own, including split models and image encoder (mmproj) files
14. Add LoRA adapters in GGUF form, checked against the model before loading
15. 26 languages, including Arabic laid out right to left
16. Open source under the MIT license
17. Report a reply that is harmful or offensive from inside the app
18. Optional: chat with hosted models through your own OpenRouter API key, or compare one with a model on your PC

**Search terms** (7 terms, 40 characters each, 21 words in all; these use 17):

1. local ai
2. local llm
3. offline ai chat
4. private ai
5. run llm locally
6. gguf model
7. local ai server

**Additional system requirements:**

- Minimum: Windows 10 version 1809 or later, 64-bit, on an Intel or AMD processor; 8 GB of memory; 2 GB of free disk space for a small model.
- Recommended: 16 GB of memory, and a graphics card with 8 GB of its own memory; 20 GB of free disk space for models.

**Product declarations:** declare that the app uses generative AI (policy 11.16).

**Store logos:** `build/store/box-art-2160.png` as the 1:1 box art and `build/store/tile-300.png` as the tile icon, drawn by `scripts/windows-icons.mjs`.

**Age rating:** answer the IARC questionnaire for what any model can produce.

**Notes for certification:**

> MonstarX Studio runs AI models on this PC. No account or sign-in is needed. To try it, open Models in the sidebar, click Download next to "LFM2.5 1.2B" (0.7 GB), then Open, then Load model, and type a message. The app ships llama.cpp in the package and downloads no code; models are data files from Hugging Face, each pinned and checked against its published checksum. It answers programs on this PC through a local API at 127.0.0.1:8080, and, only if the user turns sharing on, computers on the local network that have an access key. Optionally, people can connect their own OpenRouter API key to chat with hosted models; the app says that those messages go to OpenRouter and its provider, and everything else works without a key. Under each reply, "Report this reply" opens an email to us with the reply.

## Screenshots

Benefits first: the first ones also show in search results. Each is the store copy's real window on a plain background, under a caption. Apple reads text in screenshots for search, and a caption stays legible where the store shows pictures small.

The first versions in both stores have four, in this order:

| #   | Shows                                            | Caption                                                                                           |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 1   | A chat with a reply                              | **Local AI that works offline.** Chat with powerful AI models on your Mac (PC), even on a plane.  |
| 2   | The download list, each model marked for its fit | **Pick a model and start chatting.** Popular open models, each marked for whether it fits.        |
| 3   | Reasoning opened, in dark mode                   | **Follow the model’s reasoning.** Thinking models show their work, folded away until you want it. |
| 4   | Code, beside the model panel at its local API    | **Your own local LLM server.** Your apps, scripts and coding tools can use the model you load.    |

- **Mac:** 2560 × 1600, taken from the Mac App Store build running in its sandbox, as a copy with its own bundle ID.
- **Windows:** 2560 × 1440, from the window that the **Store screenshots** workflow captures (`e2e/store-screenshots.mjs`). The caption is repeated in Partner Center's caption field for screen readers.

Worth adding later:

- a PDF or Word file, attached and answered;
- sharing, with a computer connected;
- the menu bar or system tray menu;
- a model of your own with an adapter;
- the app in another language.

Screenshots must show the store copy, with a model from the list, and nothing that suggests models with their safety removed. They never show a price or the word "free", which Apple rejects in screenshots, so the store copy's welcome card ("Free. No subscription…") is not one of them.
