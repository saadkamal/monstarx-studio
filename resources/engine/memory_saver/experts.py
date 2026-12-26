"""Run a mixture-of-experts model with most of its experts on the SSD.

Experts are nearly all of such a model, and each token uses a few of them. This
keeps the rest of the model in memory, gives the experts what is left of the
memory target, and reads the others from the downloaded files when the model
routes a token to them. The weights are the model's own, bit for bit. For some
models, a small one guesses the next tokens, and this one checks several at once.

It works on the expert layers that mlx-lm's models share, so it needs no code
for each architecture. Qwen4 runs on the same expert cache with a runtime of its
own, in runtime.py, because it also reads large lookup tables from the SSD.
"""

import bisect
import fcntl
import importlib
import json
import math
import mmap
import os
import re
import threading
import time
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path

import mlx.core as mx
import numpy as np
from mlx.utils import tree_flatten
from mlx_lm import utils
from mlx_lm.layers.moe import QuantizedSwitchLinear, SwitchLinear
from mlx_lm.models.cache import make_prompt_cache
from mlx_lm.sample_utils import greedy_sampler

from . import _qwen4_ssd_pager as pager
from .chat import REPLY_START, ContextMemory, LastChat, Mark, only_plain
from . import drafts, targets
from .draft import DFlash
from .guesses import FEW_TOKENS, Guesses
from .system import MIB, ProcessUsage, fresh_pages, memory_pressure, safetensors_header

# Weights only images and sound need. They are read when a request has some.
MEDIA = re.compile(r"vision|visual|audio|image|multi_modal")
# Below this share of its experts, a model would wait for the SSD at every layer.
SMALLEST_SHARE = 0.03
# How many seconds the experts stay in memory for a next message.
KEEP = 300
# A reply can outgrow the memory set aside for it. The cache then shrinks.
REPLY_TOKENS = 1024
SPARE = 256 * MIB
# Larger steps read a prompt faster and take more memory from the experts.
PROMPT_STEP = {5: 512, 10: 1024, 15: 1024}
# Longer than any chat.
MOST_TOKENS = 1 << 22
TOO_LONG = (
    "This conversation exceeds the Memory Saver target. "
    "Shorten its context or select more memory."
)


@dataclass(frozen=True)
class Source:
    """Where a checkpoint keeps the bytes of one array."""

    file: object
    path: str
    name: str
    offset: int

    def read(self, array):
        """Read the array without leaving a second copy in the file cache."""
        fd = self.file.fileno()
        end = self.offset + array.nbytes
        base = self.offset - self.offset % mmap.PAGESIZE
        limit = min(os.fstat(fd).st_size, end + (-end % mmap.PAGESIZE))
        raw = np.empty(limit - base, dtype=np.uint8)
        for start in range(0, raw.size, MIB):
            piece = raw[start : start + MIB]
            if os.preadv(fd, [piece], base + start) != piece.size:
                raise OSError(f"Incomplete weight read for {self.name}")
        data = raw[self.offset - base : end - base]
        return mx.array(data).view(array.dtype).reshape(array.shape)


class Checkpoint:
    """Notes where each array comes from while mlx-lm loads a model.

    mx.load reads nothing until an array is used, and mlx-lm passes the arrays
    it does not have to convert on to the model as they are. An array the model
    holds can therefore be traced back to its file by identity.
    """

    def __init__(self):
        self.sources = {}
        self.arrays = []  # Keeps identities unique while they are looked up.
        self.mx_load = mx.load

    def __enter__(self):
        mx.load = self.load
        return self

    def __exit__(self, *_):
        mx.load = self.mx_load

    def load(self, path, *args, **kwargs):
        weights = self.mx_load(path, *args, **kwargs)
        file = open(path, "rb", buffering=0)
        fcntl.fcntl(file.fileno(), fcntl.F_NOCACHE, 1)
        body, header = safetensors_header(file)
        for name, array in weights.items():
            start, end = header[name]["data_offsets"]
            if end - start == array.nbytes:
                self.sources[id(array)] = Source(file, str(path), name, body + start)
                self.arrays.append(array)
        return weights

    def source(self, array):
        return self.sources.get(id(array))


def find_experts(model):
    """Every module that holds one matrix per expert: (parent, attribute, module, router).

    The last one says where the router is that picks its experts: a module and
    an attribute. It is None when the router is not where models usually have it.
    """
    modules = dict(model.named_modules())
    found = []
    for name, module in modules.items():
        if any(
            isinstance(child, (SwitchLinear, QuantizedSwitchLinear))
            for child in module.children().values()
        ):
            parent, _, attribute = name.rpartition(".")
            near = modules[parent], modules[parent.rpartition(".")[0]]
            router = next(((m, key) for m in near for key in ("gate", "router") if key in m), None)
            found.append((modules[parent], attribute, module, router))
    return found


def expert_arrays(module):
    """The arrays of an expert module, each with a first axis that counts experts."""
    return [
        (child, key, array)
        for child in module.children().values()
        if isinstance(child, (SwitchLinear, QuantizedSwitchLinear))
        for key, array in child.items()
        if isinstance(array, mx.array)
    ]


@dataclass(frozen=True)
class Part:
    owner: object
    key: str
    shape: tuple
    dtype: object
    bytes: int
    source: Source


class ExpertLayer:
    """Takes the place of a layer's expert module."""

    def __init__(self, module, checkpoint, router):
        self.module = module
        self.router_at, self.router = router, None
        arrays = expert_arrays(module)
        self.count = arrays[0][2].shape[0]
        self.parts = []
        for owner, key, array in arrays:
            source = checkpoint.source(array)
            if source is None or array.shape[0] != self.count:
                raise ValueError(
                    "Memory Saver requires a compatible mixture-of-experts model."
                )
            self.parts.append(
                Part(owner, key, array.shape, array.dtype, array.nbytes // self.count, source)
            )
        for part in self.parts:
            del part.owner[part.key]
        self.parts.sort(key=lambda part: -part.dtype.size)
        # Layers whose experts look the same can share one cache.
        self.layout = tuple((part.shape, part.dtype) for part in self.parts)
        self.bytes = sum(part.bytes for part in self.parts)
        self.cache = self.route = None
        self.first = 0

    def __call__(self, x, indices):
        return self.cache.run(self, x, indices)


class Route:
    """Guesses which experts the next layer will use, to read them ahead.

    A layer changes its input only a little. So the next layer's router mostly
    picks the same experts for what this layer's router got as it will for its
    own input.
    """

    def __init__(self, layers):
        self.path, self.complete, self.at = [], False, 0
        # What the last layer gave. Its slots can be written again after that.
        self.pending = None
        for layer in layers:
            layer.route = self
            if layer.router_at:
                owner, attribute = layer.router_at
                layer.router = Router(owner[attribute])
                setattr(owner, attribute, layer.router)

    def follow(self, layer):
        """Note which layer runs, and return the one that comes after it."""
        if self.path and layer is self.path[0]:
            self.complete, self.at = True, 0
        elif self.complete:
            self.at += 1
        else:
            self.path.append(layer)
        after = self.at + 1
        return self.path[after] if self.complete and after < len(self.path) else None

    def guess(self, layer, count):
        """The next layer and the experts it may use, the likeliest first, or None."""
        after = self.follow(layer)
        if after is None or None in (layer.router, after.router):
            return None
        picked = after.router.run(layer.router.input)
        # A router gives a score for every expert, or its choice with the scores.
        experts, scores = picked[:2] if isinstance(picked, (tuple, list)) else (None, picked)
        best = mx.argsort(-scores, axis=-1)[..., :count]
        return after, best if experts is None else mx.take_along_axis(experts, best, axis=-1)


class Router:
    """Takes the place of a layer's router, and notes what went into it."""

    def __init__(self, router):
        self.run, self.input = router, None

    def __call__(self, x):
        self.input = x
        return self.run(x)


class ExpertCache:
    """Memory that the CPU fills from the SSD and the GPU reads, for alike layers."""

    def __init__(self, layers, slots, read=True):
        self.layers, self.slots, self.read = layers, 0, read
        first = layers[0]
        self.route = first.route
        self.bank = pager.Bank(
            first.count * len(layers),
            [part.source.file.fileno() for layer in layers for part in layer.parts],
            [part.source.offset for layer in layers for part in layer.parts],
            [part.bytes for part in first.parts],
        )
        # Room for every expert. macOS counts only what has been written to.
        self.memory = [
            mmap.mmap(-1, part.bytes * first.count * len(layers), flags=mmap.MAP_ANON | mmap.MAP_PRIVATE)
            for part in first.parts
        ]
        for i, layer in enumerate(layers):
            layer.first, layer.cache = i * first.count, self
        self.resize(slots)

    def resize(self, slots):
        """Change how many experts fit, and keep those there are as far as they fit."""
        parts, before = self.layers[0].parts, self.slots
        self.slots = slots
        # Two axes, because MLX counts each one in 32 bits.
        rows = [
            np.frombuffer(memory, np.uint8, slots * part.bytes).reshape(slots, part.bytes)
            for part, memory in zip(parts, self.memory)
        ]
        arrays = [mx.from_dlpack(part, copy=False) for part in rows]
        self.bank.resize(arrays)
        for i, (part, array) in enumerate(zip(parts, arrays)):
            view = array.view(part.dtype).reshape(slots, *part.shape[1:])
            for layer in self.layers:
                layer.parts[i].owner[part.key] = view
        if slots < before:
            self.give_back(slots)

    def give_back(self, slots):
        """Give the memory after so many slots back to macOS.

        New pages take the place of the old ones. It is not enough to tell macOS
        that the old ones are not needed (MADV_FREE_REUSABLE). The GPU driver
        holds them for a moment longer and marks them as changed when it lets go,
        so macOS keeps them. When memory runs short it compresses them and counts
        them again. The experts then seemed to take less than they did, the rest of
        the process more, and each time the experts had to give up more memory,
        until a short chat was said not to fit.
        """
        for part, memory in zip(self.layers[0].parts, self.memory):
            fresh_pages(memory, math.ceil(slots * part.bytes / mmap.PAGESIZE) * mmap.PAGESIZE)

    def bytes(self):
        """What the experts take that are in memory."""
        return self.bank.filled() * self.layers[0].bytes

    def release(self):
        self.route.pending = None
        for layer in self.layers:
            for part in layer.parts:
                part.owner.pop(part.key, None)
            layer.cache = None

    def slots_for(self, layer, indices, guess=None):
        """Read the experts that are missing and give the slot each one is in."""
        if not self.read:
            return indices % self.slots
        if guess is None:
            return pager.resolve(self.bank, indices, layer.first)
        after, guesses = guess
        return pager.resolve(
            self.bank, indices, layer.first, after.cache.bank, guesses, after.first
        )

    def run(self, layer, x, indices):
        few = FEW_TOKENS * indices.shape[-1]
        if indices.size <= min(self.slots, few):
            route = self.route
            guess = route.guess(layer, indices.shape[-1])
            if route.pending is not None:
                indices = mx.depends(indices, route.pending)
            route.pending = layer.module(x, self.slots_for(layer, indices, guess))
            mx.async_eval(route.pending)  # The GPU starts while Python prepares the rest.
            return route.pending
        return self.run_many(layer, x, indices)

    def run_many(self, layer, x, indices):
        """Run a prompt that may use more experts than fit.

        It takes the experts in groups that fit, the ones in memory first, and
        runs all tokens of each group, so it reads each expert at most once.
        """
        route = self.route
        mx.eval(x, indices, *([] if route.pending is None else [route.pending]))
        ids = np.asarray(indices.astype(mx.uint32)).reshape(-1)
        used = np.unique(ids)
        if used.size <= self.slots:
            route.pending = layer.module(x, self.slots_for(layer, indices))
            return route.pending
        here = np.isin(used, self.bank.resident(layer.first, layer.count))
        rank = np.empty(layer.count, np.int64)
        rank[np.concatenate([used[here], used[~here]])] = np.arange(used.size)
        # Each pair is one token and one of its experts.
        pairs = np.argsort(rank[ids], kind="stable")
        ends = np.searchsorted(
            rank[ids[pairs]], np.arange(self.slots, used.size + self.slots, self.slots)
        ).tolist()
        tokens = x.reshape(-1, x.shape[-1])
        outputs = []
        for start, end in zip([0, *ends[:-1]], ends):
            group = pairs[start:end]
            slots = self.slots_for(layer, mx.array(ids[group][:, None]))
            output = layer.module(tokens[mx.array(group // indices.shape[-1])], slots)
            mx.eval(output)
            outputs.append(output.reshape(end - start, -1))
        order = np.empty(pairs.size, np.int64)
        order[pairs] = np.arange(pairs.size)
        route.pending = None
        return mx.concatenate(outputs)[mx.array(order)].reshape(*indices.shape, -1)


class ExpertMemory:
    """Gives the experts what the rest of the process leaves of the target."""

    def __init__(self, layers, gb):
        self.layers, self.gb = layers, gb
        self.route = Route(layers)
        self.caches = []
        self.next_check = 0
        self.pressure = 1
        self.lock, self.busy = threading.Lock(), threading.Event()
        requested = gb * 10**9
        recommended = mx.device_info().get("max_recommended_working_set_size")
        self.limit = min(requested, recommended or requested)
        self.expert_bytes = sum(layer.bytes * layer.count for layer in layers)
        self.resident = ProcessUsage.read().footprint

    def alike_layers(self):
        groups = defaultdict(list)
        for layer in self.layers:
            groups[layer.layout].append(layer)
        return groups.values()

    def context_limit(self, need):
        """How many tokens of context leave room for the fewest experts.

        `need` gives the memory that a chat of some length takes.
        """
        room = self.limit - self.resident - SMALLEST_SHARE * self.expert_bytes
        return max(0, bisect.bisect_right(range(MOST_TOKENS), room, key=need) - 1)

    def others(self):
        """What the process takes apart from the experts."""
        return ProcessUsage.read().footprint - sum(cache.bytes() for cache in self.caches)

    def allocate(self, reserve):
        """Fill the target with experts, apart from `reserve` bytes for what is to come."""
        self.pressure = memory_pressure()
        self.next_check = time.monotonic() + 1
        share = min(1, (self.limit - self.others() - reserve) / self.expert_bytes)
        if share < SMALLEST_SHARE:
            raise MemoryError(TOO_LONG)
        if self.pressure >= 4:
            share = min(share, 2 * SMALLEST_SHARE)
        elif self.pressure >= 2:
            share /= 2
        for i, alike in enumerate(self.alike_layers()):
            slots = max(1, int(share * alike[0].count * len(alike)))
            if i == len(self.caches):
                self.caches.append(ExpertCache(alike, slots))
            elif slots != self.caches[i].slots:
                self.caches[i].resize(slots)

    def release(self):
        for cache in self.caches:
            cache.release()
        self.caches = []
        mx.clear_cache()

    def wake(self):
        """Stop the clock of the last `rest`, before a new request."""
        with self.lock:
            self.busy.set()

    def rest(self):
        """Keep the experts for a next message, unless it takes long or memory runs short."""
        self.busy = threading.Event()
        threading.Thread(target=self.wait, args=(self.busy,), daemon=True).start()

    def wait(self, busy):
        end = time.monotonic() + KEEP
        while time.monotonic() < end and memory_pressure() < 2:
            if busy.wait(2):
                return
        with self.lock:
            if not busy.is_set():
                self.release()

    def check(self, reserve):
        """Give memory back when macOS runs short or the conversation has grown."""
        if time.monotonic() < self.next_check:
            return
        self.next_check = time.monotonic() + 1
        pressure = memory_pressure()
        # Act a little below the target: a long reply's context takes more for a
        # moment each time it moves to a larger place.
        if pressure > self.pressure or ProcessUsage.read().footprint + SPARE / 2 > self.limit:
            mx.synchronize()
            self.allocate(reserve)
        self.pressure = pressure


class ExpertPaging:
    """A loaded model that runs with most of its experts on the SSD."""

    def __init__(self, model, checkpoint, gb):
        self.model = model
        layers = []
        for parent, attribute, module, router in find_experts(model):
            layer = ExpertLayer(module, checkpoint, router)
            setattr(parent, attribute, layer)
            layers.append(layer)
        if not layers:
            raise ValueError(
                "Memory Saver requires a compatible mixture-of-experts model."
            )
        self.media, resident = [], []
        for name, array in tree_flatten(model.parameters()):
            source = checkpoint.source(array)
            if source is None:
                continue
            if MEDIA.search(name):
                self.media.append((name, source))
            else:
                resident.append((name, source.read(array)))
        model.load_weights(resident, strict=False)
        mx.eval([a for name, a in tree_flatten(model.parameters()) if not MEDIA.search(name)])
        self.memory = ExpertMemory(layers, gb)
        self.chat = LastChat()
        self.guesses = None

    def add_draft(self, path, kind, stop_ids):
        """Let a draft guess ahead, from the files in a folder."""
        config = json.loads((path / "config.json").read_text())
        target = kind(self.model, config["dflash_config"]["target_layer_ids"])
        self.guesses = Guesses(DFlash(path, target, self.memory.gb), self.chat, stop_ids)

    def read_along(self, cache, tokens):
        """Show the last tokens to the draft, and return what it keeps of them."""
        if self.guesses is None:
            return []
        self.guesses.read(cache, tokens)
        return self.guesses.draft.kv

    def measure(self, prompt_step, bytes_per_token):
        """Find what a prompt step needs, and what each token of context adds.

        It takes the second of two steps, because a step needs more once there is
        any context. What each token of context adds to that is small, and shows
        in long prompts. This reads no experts, and also prepares the GPU
        programs that the first reply uses.
        """
        for alike in self.memory.alike_layers():
            self.memory.caches.append(ExpertCache(alike, min(64, alike[0].count), read=False))
        cache = make_prompt_cache(self.model)
        peaks = []
        for tokens in (prompt_step, prompt_step, 1):
            mx.clear_cache()
            mx.reset_peak_memory()
            before = mx.get_active_memory()
            logits = self.model(mx.zeros((1, tokens), mx.uint32), cache=cache)
            kept = [entry.state for entry in cache], self.read_along(cache, tokens)
            # As in a reply, only the last step works out what comes next.
            mx.eval(*kept, *([logits] if tokens == 1 else []))
            peaks.append(mx.get_peak_memory() - before)
            del logits, kept
        self.prompt_step = prompt_step
        self.step_bytes = max(peaks)
        self.context_bytes = 0
        self.planned = 0
        self.token_bytes = bytes_per_token(cache)
        self.context = ContextMemory(cache, prompt_step)
        if self.guesses:
            self.context.layers += self.guesses.draft.context_layers()
            self.guesses.draft.reset()
        del cache
        self.memory.release()
        self.memory.resident = ProcessUsage.read().footprint

    def context_limit(self):
        """How long a chat can get, with the smallest prompt steps."""
        step = self.prompt_step / 4
        return self.memory.context_limit(
            lambda tokens: self.step_need(step, tokens) + self.growth(0, tokens)
        )

    def growth(self, start, end):
        """What a chat's cache takes to grow, and some to spare."""
        return self.context.bytes(end) - self.context.bytes(start) + SPARE

    def step_need(self, tokens, context):
        """What it takes to process some tokens of a prompt.

        Some kinds of attention need more as the context grows, and need a part
        of that for a short step too.
        """
        share = tokens / self.prompt_step
        return self.step_bytes * share + self.context_bytes * context * max(share, 1 / 4)

    def make_room(self, prompt_tokens, reply_tokens, cached_tokens):
        """Give the experts what a prompt and its reply leave, and choose the prompt's step.

        A larger step reads a prompt faster, even with fewer experts in memory,
        so it gets smaller only when it would take more than half of the room.
        """
        context = cached_tokens + prompt_tokens
        growth = self.growth(cached_tokens, context + reply_tokens)
        room = self.memory.limit - self.memory.others() - growth
        step = self.prompt_step
        while step > self.prompt_step // 4 and self.step_need(step, context) > room / 2:
            step //= 2
        self.planned = self.step_need(min(step, prompt_tokens), context)
        self.memory.allocate(self.planned + growth)
        return step

    def rest_media(self):
        """Let go of the image encoder until a request has an image again."""
        files = {source.path: None for _, source in self.media}
        for path in files:
            files[path] = mx.load(path)
        self.model.load_weights(
            [(name, files[source.path][source.name]) for name, source in self.media],
            strict=False,
        )

    def process_prompt(self, prompt, model, length, reply_tokens, kwargs):
        """Process the prompt until a reply starts, and mark the cache there if needed.

        Returns the rest of the prompt, and changes kwargs to go with that.
        """
        cache, embeddings = kwargs["prompt_cache"], kwargs.get("input_embeddings")
        plain = only_plain(cache) and self.guesses is None
        cached = self.chat.start
        step = self.make_room(length, reply_tokens, cached)
        end = length - (1 if plain else REPLY_START)
        if end <= 0:
            return prompt
        progress = kwargs.get("prompt_progress_callback") or (lambda *_: None)
        progress(0, length)
        done = 0
        while done < end:
            tokens = min(step, end - done)
            if self.step_need(tokens, cached + done + tokens) > self.planned + SPARE / 2:
                step = self.make_room(length - done, reply_tokens, cached + done)
                tokens = min(step, end - done)
            part = slice(done, done + tokens)
            inputs = {} if embeddings is None else {"input_embeddings": embeddings[part][None]}
            mx.reset_peak_memory()
            before = mx.get_active_memory()
            model(prompt[part][None], cache=cache, **inputs)
            mx.eval([entry.state for entry in cache], self.read_along(cache, tokens))
            done += tokens
            share = tokens / self.prompt_step
            if tokens == step:  # A shorter one says less about the next.
                more = mx.get_peak_memory() - before - self.step_bytes * share
                self.context_bytes = max(0, more) / share / (cached + done)
            mx.clear_cache()
            progress(done, length)
        if not plain:
            self.chat.mark = Mark(cache, cached + end, self.chat.draft)
        if embeddings is not None:
            kwargs["input_embeddings"] = embeddings[end:]
        kwargs["prompt_progress_callback"] = lambda n, _: progress(end + n, length)
        # A repetition penalty, for one, looks at the prompt too.
        kwargs["logits_processors"] = [
            lambda tokens, logits, process=process: process(
                mx.concatenate([prompt[:end], tokens]), logits
            )
            for process in kwargs.get("logits_processors") or []
        ]
        return prompt[end:]

    def generate_step(self, prompt, model, stream, **kwargs):
        """mlx-lm's generate_step, with the experts in memory only while it runs."""
        embeddings = kwargs.get("input_embeddings")
        self.memory.wake()
        if embeddings is not None:
            self.memory.release()  # The image encoder needs the room.
            mx.eval(embeddings)
            self.rest_media()
        reply = kwargs.get("max_tokens", -1)
        reply = REPLY_TOKENS if reply < 0 else min(reply, REPLY_TOKENS)
        length = len(prompt) if embeddings is None else len(embeddings)
        context = self.chat.start + length
        try:
            with mx.stream(stream):
                prompt = self.process_prompt(prompt, model, length, reply, kwargs)
            self.chat.ahead = 0
            reply_steps = self.guess_steps if self.guesses else self.mlx_generate_step
            for result in reply_steps(prompt, model, stream, **kwargs):
                yield result
                context += 1
                with mx.stream(stream):
                    self.memory.check(self.growth(context, context + REPLY_TOKENS))
        except Exception:
            mx.synchronize(stream)
            self.memory.release()
            raise
        finally:
            mx.synchronize(stream)
            if self.memory.caches:
                self.memory.rest()

    def guess_steps(
        self,
        prompt,
        model,
        stream,
        *,
        max_tokens,
        sampler,
        prompt_cache,
        logits_processors=None,
        prompt_progress_callback=None,
        input_embeddings=None,
        kv_bits=None,
        **_,
    ):
        """Like mlx-lm's generate_step, for the end of a prompt and with a draft."""
        if kv_bits is not None:
            raise ValueError("Memory Saver requires the standard KV cache.")
        sampler = sampler or greedy_sampler
        history = prompt.tolist()

        def choose(logits):
            for process in logits_processors or []:
                logits = process(mx.array(history), logits)
            scores = logits - mx.logsumexp(logits, axis=-1, keepdims=True)
            token = sampler(scores).item()
            history.append(token)
            return token, scores[0]

        always_best = sampler is greedy_sampler and not logits_processors
        inputs = {} if input_embeddings is None else {"input_embeddings": input_embeddings[None]}
        with mx.stream(stream):
            logits = model(prompt[None], cache=prompt_cache, **inputs)[:, -1]
            token, scores = choose(logits)
            self.guesses.read(prompt_cache, len(prompt))
            if prompt_progress_callback:
                prompt_progress_callback(len(prompt), len(prompt))
            self.chat.ahead = -1  # The model has yet to read it.
            yield token, scores
            most = max_tokens - 1 if max_tokens > 0 else -1
            yield from self.guesses.reply(
                model, prompt_cache, None if always_best else choose, token, most
            )


def load(provider, load_model, gb, bytes_per_token, config, root, emit):
    """Load the provider's model for paging, through mlx-lm's own loading code.

    Returns the paging, which knows what each token of context adds to memory.
    """
    if provider.cli_args.adapter_path:
        raise ValueError("Remove the adapter or switch off Memory Saver.")
    draft, draft_path = drafts.find(config), None
    if draft and root:
        emit("preparing", draft=True)
        draft_path = drafts.download(draft, Path(root))
        emit("preparing", draft=False)
    mx.set_cache_limit(32 * MIB)
    paging = None
    mlx_load_model = utils.load_model

    def load_paged(path, lazy=False, **kwargs):
        nonlocal paging
        with Checkpoint() as checkpoint:
            model, config = mlx_load_model(path, lazy=True, **kwargs)
        paging = ExpertPaging(model, checkpoint, gb)
        return model, config

    utils.load_model = load_paged
    try:
        load_model()
    finally:
        utils.load_model = mlx_load_model
    # Requests take turns: two at once would compete for the same experts.
    provider.is_batchable = False
    mx.clear_cache()
    # The package has a function of the same name, so import the module by its path.
    generation = importlib.import_module("mlx_lm.generate")
    paging.mlx_generate_step = generation.generate_step
    generation.generate_step = paging.generate_step
    paging.chat.install()
    provider.cli_args.prefill_step_size = PROMPT_STEP[gb]
    if draft_path:
        kind = getattr(targets, draft["target"])
        paging.add_draft(draft_path, kind, provider.tokenizer.eos_token_ids)
    paging.measure(PROMPT_STEP[gb], bytes_per_token)
    return paging
