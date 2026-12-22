# Qwen4 35B-A3B with Memory Saver

> Measured with version 0.5.1, which read a repacked copy of the experts. Later versions read them from the downloaded files through another cache. This benchmark has not been repeated for them.

On an Apple M3 Max with 48 GB of unified memory, the 10 GB preset used **23.78 GB less estimated peak memory** than loading the full model and generated **38.2 tokens/s**. The 5 GB preset saved **28.56 GB** and generated **22.2 tokens/s**. Both used the same unmodified 4-bit MLX checkpoint from Studio’s catalogue. [Tested checkpoint](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit/tree/8f55c0174eea7d6ee46ccaefdc1b59b219800209)

## Speed and memory across 100 fresh chats

![Fully loaded, 10 GB and 5 GB modes used 33.55, 9.77 and 4.99 GB of peak memory and generated 60.3, 38.2 and 22.2 tokens per second, respectively.](../images/qwen4-memory-saver.png)

| Preset             | Estimated peak memory | Decode tokens/s | Median time to first token | Chats at ≥30 decode tokens/s |
| ------------------ | --------------------: | --------------: | -------------------------: | ---------------------------: |
| Off (fully loaded) |              33.55 GB |            60.3 |                     0.19 s |                      100/100 |
| 10 GB              |               9.77 GB |            38.2 |                     3.02 s |                       86/100 |
| 5 GB               |               4.99 GB |            22.2 |                     4.54 s |                        0/100 |

Memory Saver keeps some expert weights in RAM and reads the others from SSD as Qwen selects them. The fully loaded run used standard MLX decoding. In both Memory Saver presets, Qwen checks each token proposed by the draft model. A byte-for-byte comparison of all 10,240 packed expert records across 40 layers matched the checkpoint’s weights, scales and biases. [Draft model](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2/tree/162f0a55c9d0649a91eaf7d4514df15f6c5c95c8) · [Measurements and expert verification](qwen4-memory-saver.json)

## Answer quality

| Preset             | GSM8K math | MMLU multiple choice | Total correct | Final answers matching Off |
| ------------------ | ---------: | -------------------: | ------------: | -------------------------: |
| Off (fully loaded) |      45/50 |                43/50 |        88/100 |                          — |
| 10 GB              |      46/50 |                44/50 |        90/100 |                     93/100 |
| 5 GB               |      45/50 |                42/50 |        87/100 |                     91/100 |

Accuracy stayed within two answers of the fully loaded score on this sample. Each question earned one point for the correct final number or option letter. Missing or ambiguous final answers scored zero. The score covers the final answer only. Agreement requires both modes to produce the same parsed answer. The data file contains the source row, answer key, model prediction and timings for every question in each mode. [All 300 scored responses](qwen4-memory-saver.json)

## How we measured

- **Hardware and model.** We ran the reference benchmark on December 13, 2026, on an Apple M3 Max with 48 GiB of unified memory, an internal Apple SSD, macOS 27.2.1 and MLX 0.32.5. All three modes used the same 4-bit MLX conversion of Qwen4-35B-A3B, tokenizer and chat template, with no adapter. Measured peaks use decimal GB. [Original Qwen model](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- **Questions.** We sampled 50 GSM8K test questions and five MMLU test questions from each of ten subjects with seed `20261213`. Each prompt requested a short explanation and a final answer. Every run used greedy decoding, thinking off and a limit of 384 generated tokens. [GSM8K source rows](https://github.com/openai/grade-school-math/blob/3101c7d5072418e28b9008a6636bde82a006892c/grade_school_math/data/test.jsonl) · [MMLU source rows](https://huggingface.co/datasets/cais/mmlu/blob/c30699e8356da336a370243923dbaf21066bb9fe/all/test-00000-of-00001.parquet)
- **Fresh chats.** The engine ran one request at a time. Each started with an empty conversation cache. The same 100 prompts ran in the same order in three blocks of 34, 33 and 33. The preset order rotated between blocks.
- **Timing.** Decode speed is the total tokens after the first divided by their total generation time across all 100 requests. Time to first token includes prompt processing after model load. Setup and model loading were timed separately.
- **Peak memory.** Each block began with cold model files. For each block we added the inference process’s peak physical footprint to the highest sampled RAM occupied by those files, then reported the largest block estimate. Those two peaks can occur at different times. The 5 GB and 10 GB settings are engine memory targets.

## Desktop release checks

The packaged engine answered the first four questions from the same suite through Studio’s local API with Hugging Face offline. The 10 GB preset scored **3/4 at 42.2 decode tokens/s** and the 5 GB preset scored **4/4 at 22.7 decode tokens/s**. Each question’s pass or fail matched its result in the corresponding 100-question run.

We also tested the **signed and notarized v0.5.1 Mac download** in a fresh Studio profile. The first 5 GB load took **33.92 seconds**, and chat returned **11** for six plus five. Switching to 10 GB reused the SSD cache and loaded in **2.02 seconds**. At both settings the API returned **42** for six times seven with token log probabilities. After unloading, Studio remembered the preset and cleared the expert cache while preserving the original model. [End-to-end test](https://github.com/saadkamal/monstarx-studio/blob/v0.5.1/e2e/memory-saver.mjs) · [Desktop release](https://github.com/saadkamal/monstarx-studio/releases/tag/v0.5.1)
