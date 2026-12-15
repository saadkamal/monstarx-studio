# Run Opensky with MonstarX Studio

I built [Opensky](https://github.com/saadkamal/opensky) to let me talk to my desktop. Studio gives it three ways to work offline. Choose the one that fits the job.

| What you want                             | What to run                        |
| ----------------------------------------- | ---------------------------------- |
| Find a control or act on a screenshot     | A vision model in Studio           |
| Add spoken commands such as “Scroll down” | Whisper alongside Studio or Ollama |
| Ask a question while the screen changes   | MiniCPM Live on its own            |

The local vision API works with the existing GitHub desktop release. The new 10 GB vision preset, optional servers and controls described here are in **main**. They’re separate from the Studio 0.6.0 download. The optional servers can run from a terminal without the desktop app.

## Use a loaded model

Load a vision model on Mac or Windows. Keep sharing off and the local API on `127.0.0.1:8080`. In [Opensky 0.6.0 or later](https://github.com/saadkamal/opensky/releases/latest), choose **Settings → Connection → MonstarX Studio**. Check the model name, save and type `point to the mute button` when it’s visible. This draws a label. For general requests Opensky can also click, type and scroll. Stay at the keyboard and press **Stop** to end a session.

The API reports its active model at `GET /v1/models`. This branch includes `capabilities.vision`. The Mac engine also reports `capabilities.memory_saver_gb`. Opensky sends screenshots to `POST /v1/chat/completions` only after checking the active model. If you change the model, refresh the connection.

On Apple silicon, Qwen4 35B-A3B 4-bit works best fully loaded if you have the RAM. With compatible weights, the **10 GB** preset in this branch can process screenshots while reading experts from SSD. It’s a memory target, and images need extra space. **5 GB** supports text only. Keep Memory Saver off for adapters and for images on older releases.

## Set up the optional servers

You’ll need Git, Node.js 22.18+ or 24, CMake, curl, tar and a C++ toolchain. On Mac, install the Xcode command line tools and CMake. On Windows, use a Visual Studio Developer shell with Desktop development with C++. On Linux use a recent GCC or Clang. I built and measured the servers on Apple silicon. The Windows and Linux helper builds are experimental.

```sh
git clone https://github.com/saadkamal/monstarx-studio.git
cd monstarx-studio
```

Pick the server you need. Setup verifies pinned source archives and the model files by SHA-256, then installs under `~/.monstarx-studio/opensky/`. Run it as your normal user. It doesn’t change Studio’s model list.

### Whisper for voice commands

```sh
npm run setup:opensky -- whisper
npm run opensky -- whisper
```

Setup builds [whisper.cpp](https://github.com/ggml-org/whisper.cpp) and downloads multilingual `base` (148 MB). The local server accepts audio at `127.0.0.1:8178/inference`. For a larger speech model, stop the server and run the following commands.

```sh
npm run setup:opensky -- whisper --small
npm run opensky -- whisper
```

This selects multilingual `small` (488 MB). Run setup without `--small` to return to `base`. The model name appears in Studio. If you installed the older `base.en` model, it still works for English. Run the updated setup once to add multilingual speech. Switching models keeps the files you already downloaded.

In Opensky, refresh your Studio or Ollama connection. In the [Opensky source build](https://github.com/saadkamal/opensky#build-from-source), use **Settings → Connection → Language** to choose a language or leave it on **Automatic**. A transcript that matches a built-in command goes straight to Opensky. Otherwise the selected vision model gets the text and a screenshot. [See my speech tests](https://github.com/saadkamal/opensky/blob/main/docs/benchmarks/whisper.md).

### MiniCPM Live for questions

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

This builds [llama.cpp-omni](https://github.com/OpenBMB/llama.cpp-omni) with [MiniCPM-o 4.5](https://huggingface.co/openbmb/MiniCPM-o-4_5-gguf). Allow about 6.8 GB for the Q4_K_M weights, audio and image encoders and projector, plus working space. Unload other large models first. In Opensky select **MiniCPM Live**, allow microphone and screen access and ask what changed. It uses a full-duplex WebSocket at `127.0.0.1:9060/backend`. Audio and screen images continue through silence. Replies appear as text. MiniCPM has no desktop tools.

Omit `--memory-saver` to keep the model warm. The default uses an 8,192-token context. Memory Saver uses 4,096 tokens, Q8 key and value caches and Flash Attention. When the session closes it releases model memory. Allow time to load again on reconnect.

### Desktop controls and cleanup

After the setup step you can use a [desktop build from source](../README.md) and open **Settings → Advanced → Opensky**. Pick Memory Saver before loading MiniCPM. Use **Unload** to stop the process. If you started it in a terminal, use Ctrl+C there instead. Only one process can own a port.

The [setup script](../scripts/setup-opensky.mjs) restricts the servers to loopback. It removes the model-loading route in Whisper and removes the file-based HTTP API in MiniCPM. Both reject browser-originated inference requests. Use a trusted machine. Other local processes may still access the ports. MiniCPM uses a private temporary folder for media. An unexpected exit may leave temporary files. To remove a server, stop it and delete its `minicpm-v1` or `whisper-v1` folder under the installation directory.

## What I measured

On a 48 GB M3 Max, the normal MiniCPM server reached **11.47 GiB** resident memory and kept **7.93 GiB** after disconnect. Memory Saver reached **9.89 GiB** and fell to **146 MiB** about 2.5 seconds after disconnect. Each mode got all six color changes right. Median time from the last voiced audio block to the first text was **1.31 s** warm and **1.35 s** with Memory Saver. These are sampled process figures. Leave room for macOS and other apps.

With Qwen4 I measured **1.77 s** to point at a control in the full model test and **16.15 s** with the 10 GB preset on smaller JPEGs. The image sizes differ, so I wouldn’t calculate a slowdown factor. I’d use the full model for interactive work if it fits. [Read the methods, timings and limits](https://github.com/saadkamal/opensky/blob/main/docs/latency.md#local-models).
