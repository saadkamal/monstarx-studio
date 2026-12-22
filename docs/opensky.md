# Connect Opensky to a Studio model

[Opensky](https://github.com/saadkamal/opensky) runs on its own. If you want it to use a model you already run in Studio, connect through the standard local API.

1. Load a vision model in Studio. On the same computer, leave network sharing off.
2. In Opensky, choose **Connect your own server** and enter the address from Studio’s model panel, usually `http://localhost:8080/v1`. [Opensky’s local setup guide](https://github.com/saadkamal/opensky/blob/main/docs/local.md#monstarx-studio)
3. Check the model name, save and try “Point to the mute button” when it’s visible. Stay at the keyboard while Opensky is controlling your desktop.

Studio reports image support at `GET /v1/models` under `capabilities.vision`. If you switch models, refresh the connection. For compatible Qwen4 vision models, **Off**, **Smaller batches**, **15 GB** and **10 GB** can read screenshots. The **5 GB** preset supports text only.

## Optional standalone servers

These command-line tools are for clients that use a separate Whisper or MiniCPM server. They run independently of the Studio desktop app. You can skip them when connecting to Studio’s local API.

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

This selects multilingual `small` (488 MB). Run setup without `--small` to return to `base`. If you installed the older `base.en` model, it still works for English. Run the updated setup once to add multilingual speech. Switching models keeps the files you already downloaded.

[See my speech tests](https://github.com/saadkamal/opensky/blob/main/docs/benchmarks/whisper.md).

### MiniCPM Live for questions

```sh
npm run setup:opensky -- minicpm
npm run opensky -- minicpm --memory-saver
```

This builds [llama.cpp-omni](https://github.com/OpenBMB/llama.cpp-omni) with [MiniCPM-o 4.5](https://huggingface.co/openbmb/MiniCPM-o-4_5-gguf). Allow about 6.8 GB for the Q4_K_M weights, audio and image encoders and projector, plus working space. Unload other large models first. The server uses a full-duplex WebSocket at `127.0.0.1:9060/backend`. Audio and screen images continue through silence. Replies appear as text. MiniCPM has no desktop tools.

Omit `--memory-saver` to keep the model warm. The default uses an 8,192-token context. Memory Saver uses 4,096 tokens, Q8 key and value caches and Flash Attention. When the session closes it releases model memory. Allow time to load again on reconnect.

### Stop or remove a server

Press Ctrl+C in the terminal where you started the server. Only one process can own a port.

The [setup script](../scripts/setup-opensky.mjs) restricts the servers to loopback. It removes the model-loading route in Whisper and removes the file-based HTTP API in MiniCPM. Both reject browser-originated inference requests. Use a trusted machine. Other local processes may still access the ports. MiniCPM uses a private temporary folder for media. An unexpected exit may leave temporary files. To remove a server, stop it and delete its `minicpm-v1` or `whisper-v1` folder under the installation directory.

## What I measured

On a 48 GB M3 Max, the normal MiniCPM server reached **11.47 GiB** resident memory and kept **7.93 GiB** after disconnect. Memory Saver reached **9.89 GiB** and fell to **146 MiB** about 2.5 seconds after disconnect. Each mode got all six color changes right. Median time from the last voiced audio block to the first text was **1.31 s** warm and **1.35 s** with Memory Saver. These are sampled process figures. Leave room for macOS and other apps.

With Qwen4 I measured **1.77 s** to point at a control in the full model test and **16.15 s** with the 10 GB preset on smaller JPEGs. The image sizes differ, so I wouldn’t calculate a slowdown factor. I’d use the full model for interactive work if it fits. [Read the methods, timings and limits](https://github.com/saadkamal/opensky/blob/main/docs/latency.md#local-models).
