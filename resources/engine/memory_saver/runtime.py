"""Single-request MLX generation using disk-backed experts and verified drafts."""

import atexit
import fcntl
import hashlib
import importlib
from collections import deque
from contextlib import ExitStack
from pathlib import Path

import mlx.core as mx
from mlx_lm.sample_utils import greedy_sampler
from mlx_lm.utils import load_tokenizer

from .draft import DFlash2, begin_verification, finish_verification
from .paging import WorkingMemory, load_target, release_cache, uncached_weights


DRAFT_REPO = "RadixArk/Qwen4-35B-A3B-Dflash2"
REVISION = "162f0a55c9d0649a91eaf7d4514df15f6c5c95c8"
DRAFT_FILES = {
    "config.json": (
        2072,
        "62812584d0cb5a1824a8141d7996cd546a97df952fe785a8e6e0c07e96a0801f",
    ),
    "model.safetensors": (
        790326352,
        "50dd263ecee4e8e8ec26c1a7c3d3b9630450305483c35cad2f4b60cb7ad3dc9d",
    ),
}


def matches(path, size, digest):
    if not path.is_file() or path.stat().st_size != size:
        return False
    with path.open("rb", buffering=0) as source:
        fcntl.fcntl(source.fileno(), fcntl.F_NOCACHE, 1)
        return hashlib.file_digest(source, "sha256").hexdigest() == digest


def draft_directory(root):
    from huggingface_hub import hf_hub_download

    folder = root / "draft" / REVISION
    folder.mkdir(parents=True, exist_ok=True)
    for name, (size, digest) in DRAFT_FILES.items():
        path = folder / name
        if matches(path, size, digest):
            continue
        hf_hub_download(
            DRAFT_REPO,
            name,
            revision=REVISION,
            local_dir=folder,
            force_download=path.exists(),
            token=False,
        )
        if not matches(path, size, digest):
            raise OSError(
                f"The downloaded draft file {name} failed verification. Try loading again."
            )
    return folder


def load(provider, model_path, budget, root, emit):
    if provider.cli_args.adapter_path:
        raise ValueError("Remove the adapter or switch off Memory Saver.")
    if not root:
        raise ValueError("Memory Saver needs a writable cache folder.")
    root = Path(root)
    key = hashlib.sha256(str(model_path).encode()).hexdigest()
    emit("preparing", stage="draft")
    draft_path = draft_directory(root)
    emit("preparing", stage="pack")
    # The provider and file handles live in Studio's process for this model.
    with ExitStack() as stack:
        model, banks, config = load_target(
            Path(model_path), root / "models" / key, stack, budget == 5
        )
        tokenizer = load_tokenizer(
            Path(model_path),
            {"trust_remote_code": False},
            eos_token_ids=config.get("eos_token_id"),
        )
        draft = DFlash2(draft_path, model, weight_loader=uncached_weights)
        runtime = PagedGeneration(budget, banks, draft, tokenizer.eos_token_ids)
        importlib.import_module("mlx_lm.generate").generate_step = runtime.generate_step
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


class PagedGeneration:
    """The server serializes calls and supplies its usual sampler, cache and tokenizer."""

    def __init__(self, gb, banks, draft, stop_ids):
        self.gb, self.banks, self.draft, self.stop_ids = gb, banks, draft, stop_ids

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
        prefill_step_size=4,
        kv_bits=None,
        **kwargs,
    ):
        if kv_bits is not None:
            raise ValueError("Memory Saver requires the standard KV cache.")
        if input_embeddings is not None and len(input_embeddings) != len(prompt):
            raise ValueError("Image embeddings must match the prompt length.")
        if not len(prompt):
            raise ValueError("Empty prompt")
        # No KV is retained across requests. A stopped speculative block may have
        # accepted more tokens than the HTTP client read.
        cache = prompt_cache
        draft = self.draft
        draft.reset()
        for i in draft.taps:
            cache[i].draft_hidden = None
        sampler = sampler or greedy_sampler
        history = prompt.tolist() if logits_processors else None
        recent = deque(maxlen=6)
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

        try:
            with mx.stream(stream):
                memory = WorkingMemory(
                    self.banks, self.gb, model.args.text.num_experts_per_tok
                )
                pos = 0
                while pos < len(prompt):
                    memory.check()
                    n = min(4, prefill_step_size, memory.chunk, len(prompt) - pos)
                    embeddings = None if input_embeddings is None else input_embeddings[None, pos : pos + n]
                    logits = model(prompt[None, pos : pos + n], cache, input_embeddings=embeddings)
                    draft.append(cache, n)
                    # Fence each chunk before its expert buffers can be reused.
                    mx.eval(logits, draft.kv)
                    pos += n
                    if prompt_progress_callback and (
                        pos == len(prompt) or pos // 64 != (pos - n) // 64
                    ):
                        prompt_progress_callback(pos, len(prompt))
                token, probs = choose(logits[:, -1, :])
                yield token, probs
                produced = 1
                while (
                    max_tokens < 0 or produced < max_tokens
                ) and token not in self.stop_ids:
                    memory.check()
                    matched, checked = (
                        sum(x for x, _ in recent),
                        sum(y for _, y in recent),
                    )
                    width = (
                        6
                        if checked >= 6 and matched >= 0.78 * checked
                        else (5 if self.gb == 5 else 4)
                    )
                    # Vision positions advance independently from token offsets.
                    # Single-token decode avoids speculative position rollback.
                    width = 1 if input_embeddings is not None else min(width, memory.chunk, draft.max_width)
                    if max_tokens > 0:
                        width = min(width, max_tokens - produced)
                    guesses = (
                        draft.propose(
                            token, width, adaptive=True, check_first=self.gb == 5
                        )
                        if width > 1
                        else mx.array([[token]])
                    )
                    ids = guesses[0].tolist()
                    begin_verification(cache)
                    logits = model(guesses, cache)[0]
                    emitted = []
                    if sampler is greedy_sampler and not logits_processors:
                        predictions = mx.argmax(logits, axis=-1).tolist()
                        for i, token in enumerate(predictions):
                            row = logits[i]
                            emitted.append((token, row - mx.logsumexp(row)))
                            if (
                                token in self.stop_ids
                                or i + 1 == len(ids)
                                or token != ids[i + 1]
                            ):
                                break
                    else:
                        # The target samples each accepted position from its original
                        # distribution. A wrong proposal ends the block immediately.
                        for i in range(len(ids)):
                            token, probs = choose(logits[i : i + 1])
                            emitted.append((token, probs))
                            if (
                                token in self.stop_ids
                                or i + 1 == len(ids)
                                or token != ids[i + 1]
                            ):
                                break
                    count = len(emitted)
                    finish_verification(cache, count, len(ids))
                    draft.append(cache, count)
                    recent.append((count - 1, min(count, len(ids) - 1)))
                    produced += count
                    yield from emitted
        finally:
            mx.synchronize(stream)
            draft.reset()
            release_cache(self.banks)
