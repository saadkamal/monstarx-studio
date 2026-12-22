"""Single-request MLX generation using disk-backed experts and verified drafts."""

import atexit
import importlib
import json
from contextlib import ExitStack
from pathlib import Path

import mlx.core as mx
from mlx_lm.sample_utils import greedy_sampler
from mlx_lm.utils import load_tokenizer

from .chat import REPLY_START, ContextMemory, LastChat, Mark
from . import drafts
from .draft import DFlash
from .experts import ExpertMemory
from .guesses import Guesses
from .paging import load_target, uncached_weights
from .system import MIB
from .targets import Qwen4


# How many tokens of a prompt are read at once, by preset.
PROMPT_STEP = {5: 128, 10: 128, 15: 512}
# How far ahead memory is set aside for a reply. A longer one takes it from the experts.
REPLY_TOKENS = 1024
# What a prompt step or a proposal takes, by preset.
RESERVE = {5: 448 * MIB, 10: 576 * MIB, 15: 896 * MIB}


def load(provider, model_path, budget, root, emit):
    if provider.cli_args.adapter_path:
        raise ValueError("Remove the adapter or switch off Memory Saver.")
    if not root:
        raise ValueError("Memory Saver needs a writable cache folder.")
    root = Path(root)
    emit("preparing", draft=True)
    config = json.loads((Path(model_path) / "config.json").read_text())
    draft_path = drafts.download(drafts.find(config), root)
    emit("preparing", draft=False)
    # The provider and file handles live in Studio's process for this model.
    with ExitStack() as stack:
        model, layers, config = load_target(Path(model_path), stack, budget == 5)
        tokenizer = load_tokenizer(
            Path(model_path),
            {"trust_remote_code": False},
            eos_token_ids=config.get("eos_token_id"),
        )
        layer_ids = json.loads((draft_path / "config.json").read_text())["dflash_config"]["target_layer_ids"]
        draft = DFlash(draft_path, Qwen4(model, layer_ids), budget, weight_loader=uncached_weights)
        runtime = PagedGeneration(budget, layers, draft, tokenizer.eos_token_ids)
        importlib.import_module("mlx_lm.generate").generate_step = runtime.generate_step
        runtime.chat.install()
        provider.model, provider.tokenizer = model, tokenizer
        provider.model_key = (model_path, None, None)
        provider.is_batchable = False
        provider.processor = provider.draft_model = None
        if hasattr(model.model, "vision_tower"):
            from dataclasses import replace
            from mlx_lm.models.qwen4_exp.processor import Processor

            # Keep transient vision activations within the smaller budget.
            provider.processor = replace(Processor.from_config(config), max_pixels=640 * 640)
        atexit.register(stack.pop_all().close)
    return runtime


class PagedGeneration:
    """The server serializes calls and supplies its usual sampler, cache and tokenizer."""

    def __init__(self, gb, layers, draft, stop_ids):
        self.gb, self.draft = gb, draft
        self.context = None  # Known after the first prompt.
        self.memory = ExpertMemory(layers, gb)
        self.chat = LastChat()
        self.guesses = Guesses(draft, self.chat, stop_ids)

    def context_limit(self):
        """How long a chat can get, or None before the first one."""
        if self.context is None:
            return None
        return self.memory.context_limit(
            lambda tokens: RESERVE[self.gb] + self.context.bytes(tokens)
        )

    def generate_step(
        self,
        prompt,
        model,
        stream,
        *,
        max_tokens,
        sampler,
        logits_processors,
        prompt_cache,
        prompt_progress_callback=None,
        input_embeddings=None,
        prefill_step_size=2048,
        kv_bits=None,
        **kwargs,
    ):
        if kv_bits is not None:
            raise ValueError("Memory Saver requires the standard KV cache.")
        if input_embeddings is not None and len(input_embeddings) != len(prompt):
            raise ValueError("Image embeddings must match the prompt length.")
        if not len(prompt):
            raise ValueError("Empty prompt")
        cache = prompt_cache
        draft = self.draft
        draft.target.listen(cache)
        sampler = sampler or greedy_sampler
        history = prompt.tolist() if logits_processors else None
        if prompt_progress_callback:
            prompt_progress_callback(0, len(prompt))

        def choose(logits):
            # Stateful processors must only observe tokens committed to this reply.
            if logits_processors:
                ids = mx.array(history)
                for processor in logits_processors:
                    logits = processor(ids, logits)
            probs = logits - mx.logsumexp(logits, axis=-1, keepdims=True)
            token = sampler(probs).item()
            if history is not None:
                history.append(token)
            return token, probs[0]

        memory, start = self.memory, self.chat.start
        memory.wake()

        def reserve(done):
            """What the rest of the prompt and a reply add to memory."""
            if self.context is None:
                return RESERVE[self.gb]
            end = start + max(done, len(prompt)) + REPLY_TOKENS
            return RESERVE[self.gb] + self.context.bytes(end) - self.context.bytes(start + done)

        try:
            with mx.stream(stream):
                memory.allocate(reserve(0))
                pos, reply = 0, len(prompt) - REPLY_START
                while pos < len(prompt):
                    memory.check(reserve(pos))
                    # Stop where the reply starts, to come back to for the next message.
                    stop = reply if pos < reply else len(prompt)
                    n = min(PROMPT_STEP[self.gb], prefill_step_size, stop - pos)
                    embeddings = None if input_embeddings is None else input_embeddings[None, pos : pos + n]
                    logits = model(prompt[None, pos : pos + n], cache, input_embeddings=embeddings)
                    self.guesses.read(cache, n)
                    mx.eval([entry.state for entry in cache], draft.kv)
                    pos += n
                    if pos < len(prompt):
                        logits = None  # Unused, it would hold on to the expert cache.
                        if self.context is None:
                            # Now it shows what the rest of the first prompt will take.
                            self.context = ContextMemory(cache)
                            memory.allocate(reserve(pos))
                    if pos == reply:
                        self.chat.mark = Mark(cache, start + pos, draft)
                    if prompt_progress_callback and (
                        pos == len(prompt) or pos // 64 != (pos - n) // 64
                    ):
                        prompt_progress_callback(pos, len(prompt))
                self.context = ContextMemory(cache)
                token, probs = choose(logits[:, -1, :])
                self.chat.ahead = -1  # The model has yet to read it.
                yield token, probs
                # Vision positions advance independently from token offsets.
                # Single-token decode avoids going back in them.
                self.guesses.guessing = input_embeddings is None
                yield from self.guesses.reply(
                    model,
                    cache,
                    choose if logits_processors or sampler is not greedy_sampler else None,
                    token,
                    max_tokens - 1 if max_tokens > 0 else -1,
                    lambda produced: memory.check(reserve(len(prompt) + 1 + produced)),
                )
        except Exception:
            mx.synchronize(stream)
            memory.release()
            raise
        finally:
            mx.synchronize(stream)
            if memory.caches:
                memory.rest()
