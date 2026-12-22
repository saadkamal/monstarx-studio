# Copyright © 2026 MLX Contributors
"""Load Qwen4 text weights and read routed experts into a bounded Metal buffer."""

import ctypes
import fcntl
import hashlib
import json
import math
import mmap
import os
import shutil
import struct
import time
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from functools import lru_cache

import mlx.core as mx
import mlx.nn as nn
import numpy as np

from . import _qwen4_ssd_pager, qwen4

MIB = 1024**2
LIBC = ctypes.CDLL(None)
PARTS = ("weight", "scales", "biases")
DTYPES = {
    "U32": (np.uint32, mx.uint32),
    "BF16": (np.uint16, mx.bfloat16),
    "F16": (np.float16, mx.float16),
    "F32": (np.float32, mx.float32),
}


class ProcessUsage(ctypes.Structure):
    # Darwin's rusage_info_v4, from sys/resource.h.
    _fields_ = [
        ("uuid", ctypes.c_uint8 * 16),
        ("cpu_and_pages", ctypes.c_uint64 * 7),
        ("footprint", ctypes.c_uint64),
        ("process_and_child_times", ctypes.c_uint64 * 8),
        ("disk_read", ctypes.c_uint64),
        ("write_and_cpu_counters", ctypes.c_uint64 * 11),
        ("peak_footprint", ctypes.c_uint64),
        ("remaining_counters", ctypes.c_uint64 * 6),
    ]

    @classmethod
    def read(cls):
        usage = cls()
        if LIBC.proc_pid_rusage(os.getpid(), 4, ctypes.byref(usage)):
            raise OSError("Could not read process memory usage")
        return usage


@dataclass(frozen=True)
class Tensor:
    fd: int
    offset: int
    shape: tuple
    dtype: str
    row_bytes: int

    def read_row(self, row):
        data = os.pread(self.fd, self.row_bytes, self.offset + row * self.row_bytes)
        if len(data) != self.row_bytes:
            raise OSError("Incomplete safetensors row")
        return data


def safetensors_header(file):
    length = struct.unpack("<Q", file.read(8))[0]
    if length > min(100_000_000, os.fstat(file.fileno()).st_size - 8):
        raise ValueError("Invalid safetensors header length")
    return 8 + length, json.loads(file.read(length))


def uncached_weights(path, leave_lazy=()):
    """Read resident weights without storing a second copy in the file cache."""
    weights = mx.load(str(path))
    with open(path, "rb", buffering=0) as file:
        fd = file.fileno()
        fcntl.fcntl(fd, fcntl.F_NOCACHE, 1)
        body, header = safetensors_header(file)
        length = os.fstat(fd).st_size
        for name, array in weights.items():
            if any(part in name for part in leave_lazy) or not array.nbytes:
                continue
            start, end = header[name]["data_offsets"]
            start += body
            end += body
            if end - start != array.nbytes:
                raise ValueError(f"Unexpected safetensors size for {name}")
            # Large or unaligned reads can populate the macOS file cache even with F_NOCACHE.
            base = start - start % mmap.PAGESIZE
            limit = min(length, end + (-end % mmap.PAGESIZE))
            raw = np.empty(limit - base, dtype=np.uint8)
            for off in range(0, raw.size, MIB):
                piece = raw[off : off + MIB]
                if os.preadv(fd, [piece], base + off) != piece.size:
                    raise OSError(f"Incomplete weight read for {name}")
            data = raw[start - base : end - base]
            weights[name] = mx.array(data).view(array.dtype).reshape(array.shape)
    return weights


def read_index(path, stack):
    tensors = {}
    for shard in sorted(path.glob("model*.safetensors")):
        f = stack.enter_context(shard.open("rb"))
        fcntl.fcntl(f.fileno(), fcntl.F_NOCACHE, 1)
        body, header = safetensors_header(f)
        for key, meta in header.items():
            if not any(
                s in key
                for s in (".switch_mlp.", ".ngram_embedding.", ".embed_tokens.")
            ):
                continue
            start, stop = meta["data_offsets"]
            shape = tuple(meta["shape"])
            if (
                not shape
                or shape[0] <= 0
                or not 0 <= start < stop <= os.fstat(f.fileno()).st_size - body
                or (stop - start) % shape[0]
            ):
                raise ValueError(f"Invalid tensor extent for {key}")
            key = key.removeprefix("language_model.")
            tensors[key] = Tensor(
                f.fileno(),
                body + start,
                shape,
                meta["dtype"],
                (stop - start) // shape[0],
            )
    return tensors


class DiskEmbedding:
    """Read exact packed rows across the checkpoint's embedding shards."""

    def __init__(self, shards, start, table):
        self.shards = shards
        self.start = start
        self.shard_rows = shards[0][0].shape[0]
        self.group_size, self.bits, self.mode = table.group_size, table.bits, table.mode
        self.row = lru_cache(maxsize=256)(self._read)

    def _read(self, index):
        shard, row = divmod(self.start + index, self.shard_rows)
        return tuple(t.read_row(row) for t in self.shards[shard])

    def read_rows(self, indices):
        return [self.row(i) for i in indices]

    def __call__(self, ids):
        return self.decode(self.read_rows(np.asarray(ids).ravel().tolist()), ids.shape)

    def decode(self, rows, shape):
        arrays = []
        for tensor, pieces in zip(self.shards[0], zip(*rows), strict=True):
            storage, dtype = DTYPES[tensor.dtype]
            data = np.frombuffer(b"".join(pieces), dtype=storage)
            arrays.append(mx.array(data).view(dtype).reshape(*shape, -1))
        return mx.dequantize(
            *arrays, group_size=self.group_size, bits=self.bits, mode=self.mode
        )


class TableLookup:
    def __init__(self, tables, pool):
        self.tables, self.pool = tables, pool
        formats = {
            (
                t.group_size,
                t.bits,
                t.mode,
                tuple((p.dtype, p.row_bytes) for p in t.shards[0]),
            )
            for t in tables
        }
        self.uniform = len(formats) == 1

    def __call__(self, ids):
        ids_by_head = np.asarray(ids).reshape(-1, len(self.tables)).T.tolist()
        work = [
            self.pool.submit(t.read_rows, indices)
            for t, indices in zip(self.tables, ids_by_head, strict=True)
        ]
        rows = [f.result() for f in work]
        if self.uniform:
            packed = [row for token in zip(*rows, strict=True) for row in token]
            return self.tables[0].decode(packed, ids.shape).reshape(*ids.shape[:-1], -1)
        return mx.concatenate(
            [
                t.decode(r, ids.shape[:-1])
                for t, r in zip(self.tables, rows, strict=True)
            ],
            axis=-1,
        )


def page_embeddings(model, tensors, pool):
    for i, layer in enumerate(model.layers):
        if layer.ple is None:
            continue
        embedding = layer.ple.ple_embedding
        prefix = f"model.layers.{i}.ple.ple_embedding.ngram_embedding."
        tables = []
        shards = []
        while f"{prefix}shards.{len(shards)}.weight" in tensors:
            shard = f"{prefix}shards.{len(shards)}"
            shards.append(tuple(tensors[f"{shard}.{k}"] for k in PARTS))
        start = 0
        for head, table in enumerate(embedding.ngram_embedding):
            if shards:
                tables.append(DiskEmbedding(shards, start, table))
            else:
                parts = tuple(tensors[f"{prefix}{head}.{k}"] for k in PARTS)
                tables.append(DiskEmbedding([parts], 0, table))
            start += embedding.head_vocab_sizes[head]
        embedding.lookup = TableLookup(tables, pool)
        embedding.ngram_embedding = []


class ExpertBank:
    def __init__(self, switch, prefix, tensors):
        self.switch = switch
        self.parts = []
        for name in ("up_proj", "gate_proj", "down_proj"):
            proj = getattr(switch, name)
            if (
                getattr(proj, "mode", None) != "affine"
                or proj.bits != 4
                or proj.group_size != 64
            ):
                raise ValueError(
                    "Memory Saver requires four-bit affine experts with group size 64"
                )
            for key in PARTS:
                tensor_name = f"{prefix}.{name}.{key}"
                if tensor_name not in tensors:
                    raise ValueError(f"Missing stacked MLX expert tensor {tensor_name}")
                t = tensors[tensor_name]
                original = getattr(proj, key)
                if original.shape != t.shape or original.dtype != DTYPES[t.dtype][1]:
                    raise ValueError(
                        f"Checkpoint layout mismatch for {prefix}.{name}.{key}"
                    )
                self.parts.append((proj, key, t))
                delattr(proj, key)
        self.num_experts = self.parts[0][2].shape[0]
        self.expert_bytes = sum(t.row_bytes for _, _, t in self.parts)
        self.packed = None
        self.arena = None
        self.layout = tuple((t.shape, t.row_bytes, t.dtype) for _, _, t in self.parts)
        self.slots = 0

    def follows_in_pack(self, previous):
        if (
            self.packed is None
            or previous.packed is None
            or self.layout != previous.layout
        ):
            return False
        fd, offset = previous.packed
        return self.packed == (
            fd,
            offset + previous.num_experts * previous.expert_bytes,
        )

    def __call__(self, x, indices):
        return self.arena.run(self, x, indices)

    def release(self):
        if self.arena is not None and self.arena.pending is not None:
            mx.eval(self.arena.pending)
            self.arena.pending = None
        for projection, key, _ in self.parts:
            if key in projection:
                delattr(projection, key)
        self.arena = None
        self.slots = 0


class NativeArena:
    """One block of shared CPU/Metal memory for compatible expert matrices."""

    def __init__(self, banks, slots, favor_frequency):
        first = banks[0]
        capacity = slots * len(banks)
        pages = math.ceil(capacity * first.expert_bytes / mmap.PAGESIZE) * mmap.PAGESIZE
        backing = mmap.mmap(-1, pages, flags=mmap.MAP_ANON | mmap.MAP_PRIVATE)
        storage = mx.from_dlpack(np.frombuffer(backing, dtype=np.uint8), copy=False)
        fd, offset = first.packed
        self.reader = _qwen4_ssd_pager.Bank(
            first.num_experts * len(banks),
            capacity,
            storage,
            [fd],
            [offset],
            [first.expert_bytes],
        )
        if favor_frequency:
            self.reader.favor_frequent(len(banks))
        self.pending = None
        self.fast_sync = os.environ.get("MLX_METAL_FAST_SYNCH") == "1"
        offset = 0
        for part_index, (_, _, tensor) in enumerate(first.parts):
            host_type, dtype = DTYPES[tensor.dtype]
            unit = np.dtype(host_type).itemsize
            if len(tensor.shape) != 3 or offset % unit or first.expert_bytes % unit:
                raise ValueError(
                    "Expert matrix layout is incompatible with native paging"
                )
            view = mx.as_strided(
                storage.view(dtype),
                shape=(capacity, *tensor.shape[1:]),
                strides=(first.expert_bytes // unit, tensor.shape[-1], 1),
                offset=offset // unit,
            )
            for bank in banks:
                proj, key, _ = bank.parts[part_index]
                setattr(proj, key, view)
            offset += tensor.row_bytes

    def ready_indices(self, indices):
        if self.pending is None:
            return indices
        if self.fast_sync:
            # The CPU reader writes shared storage outside the MLX array graph.
            mx.eval(self.pending)
            return indices
        return mx.depends(indices, self.pending)

    def run(self, bank, x, indices):
        indices = self.ready_indices(indices)
        mapped = _qwen4_ssd_pager.resolve(self.reader, indices, bank.expert_offset)
        self.pending = bank.switch(x, mapped)
        return self.pending


def write_pack(out, banks):
    fcntl.fcntl(out.fileno(), fcntl.F_NOCACHE, 1)
    for bank in banks:
        for first in range(0, bank.num_experts, 16):
            count = min(16, bank.num_experts - first)
            block = np.empty((count, bank.expert_bytes), np.uint8)
            column = 0
            for _, _, tensor in bank.parts:
                size = count * tensor.row_bytes
                data = os.pread(
                    tensor.fd, size, tensor.offset + first * tensor.row_bytes
                )
                if len(data) != size:
                    raise OSError("Incomplete source expert")
                end = column + tensor.row_bytes
                block[:, column:end] = np.frombuffer(data, np.uint8).reshape(count, -1)
                column = end
            out.write(block)
    out.flush()
    os.fsync(out.fileno())


def pack_experts(folder, banks, stack):
    folder.mkdir(parents=True, exist_ok=True)
    parts = [t for bank in banks for _, _, t in bank.parts]
    stats = {fd: os.fstat(fd) for fd in {t.fd for t in parts}}
    layout = [
        (
            stats[t.fd].st_dev,
            stats[t.fd].st_ino,
            stats[t.fd].st_size,
            stats[t.fd].st_mtime_ns,
            t.offset,
            t.shape,
            t.row_bytes,
            t.dtype,
        )
        for t in parts
    ]
    digest = hashlib.sha256(json.dumps(layout).encode()).hexdigest()
    path = folder / f"experts-v1-{digest}.bin"
    size = sum(bank.expert_bytes * bank.num_experts for bank in banks)
    with (folder / "pack.lock").open("ab") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        partial = folder / "experts.partial"
        # A cancelled first load can leave a partial pack. Only this lock owns it.
        partial.unlink(missing_ok=True)
        # An updated checkpoint can reuse the space occupied by its old pack.
        for old in folder.glob("experts-v1-*.bin"):
            if old != path:
                old.unlink(missing_ok=True)
        if not path.is_file() or path.stat().st_size != size:
            path.unlink(missing_ok=True)
            if shutil.disk_usage(folder).free < size:
                raise OSError(
                    f"Memory Saver needs {size / 1e9:.1f} GB of free disk space to prepare this model."
                )
            try:
                with partial.open("xb") as out:
                    write_pack(out, banks)
                    if out.tell() != size:
                        raise OSError("Incomplete expert pack")
                partial.replace(path)
            finally:
                partial.unlink(missing_ok=True)
        packed = stack.enter_context(path.open("rb"))
    fcntl.fcntl(packed.fileno(), fcntl.F_NOCACHE, 1)
    offset = 0
    for bank in banks:
        bank.packed = (packed.fileno(), offset)
        offset += bank.num_experts * bank.expert_bytes


def load_target(path, pack_dir, stack, small):
    config = json.loads((path / "config.json").read_text())
    text = config.get("text_config", config)
    quant = config.get("quantization", {})
    if (
        config.get("model_type") not in ("qwen4_exp", "qwen4_moe")
        or [
            text.get(k)
            for k in (
                "hidden_size",
                "num_hidden_layers",
                "num_experts",
                "num_experts_per_tok",
                "vocab_size",
            )
        ]
        != [2048, 40, 256, 8, 248320]
        or quant.get("bits") != 4
        or quant.get("group_size") != 64
        or quant.get("mode", "affine") != "affine"
        or config.get("model_file")
    ):
        raise ValueError(
            "Memory Saver requires the Qwen4-35B-A3B four-bit affine MLX checkpoint."
        )
    mx.set_cache_limit(32 * MIB)
    tensors = read_index(path, stack)
    lazy = [".switch_mlp.", ".ngram_embedding.", "vision_tower.", "visual.", "mtp."]
    if small:
        lazy.append(".embed_tokens.")
    weights = {}
    for shard in sorted(path.glob("model*.safetensors")):
        weights.update(uncached_weights(shard, leave_lazy=lazy))
    # At 10 GB we can keep the encoder and MLX's multimodal attention in
    # memory. Keep the pager's recurrent layers for exact draft rollback.
    vision = not small and config.get("vision_config") and any(
        "vision_tower." in k or ".visual." in k for k in weights
    )
    if vision:
        from mlx_lm.models import qwen4_exp
        from .qwen4.layers import DecoderLayer

        model = qwen4_exp.Model(qwen4_exp.ModelArgs.from_dict(config))
        for i, original in enumerate(model.layers):
            layer = DecoderLayer(model.args.text, layer_idx=i)
            if layer.layer_type == "full_attention":
                layer.self_attn = original.self_attn
            model.model.layers[i] = layer
        del original, layer
    else:
        model = qwen4.Model(qwen4.ModelArgs.from_dict(config))
    weights = model.sanitize(weights)

    tensor_names = set(weights)

    def quantized(name, module):
        if not hasattr(module, "to_quantized") or name + ".scales" not in tensor_names:
            return False
        # sanitize() strips the mlx-vlm prefix from weights. The config
        # still uses it for per-layer overrides such as 8-bit routers.
        return quant.get(name, quant.get("language_model." + name, True))

    nn.quantize(model, group_size=64, bits=4, mode="affine", class_predicate=quantized)
    model.eval()
    model.load_weights(list(weights.items()), strict=True)
    del weights
    pool = stack.enter_context(ThreadPoolExecutor(max_workers=8))
    page_embeddings(model, tensors, pool)
    if small:
        table = model.model.embed_tokens
        rows = [tensors["model.embed_tokens." + key] for key in PARTS]
        model.model.embed_tokens = DiskEmbedding([rows], 0, table)
        del table
    banks = []
    for i, layer in enumerate(model.layers):
        bank = ExpertBank(
            layer.mlp.switch_mlp, f"model.layers.{i}.mlp.switch_mlp", tensors
        )
        layer.mlp.switch_mlp = bank
        banks.append(bank)
    mx.eval(model.parameters())
    mx.clear_cache()
    pack_experts(pack_dir, banks, stack)
    return model, banks, config


def memory_pressure():
    level = ctypes.c_int()
    size = ctypes.c_size_t(ctypes.sizeof(level))
    if LIBC.sysctlbyname(
        b"kern.memorystatus_vm_pressure_level",
        ctypes.byref(level),
        ctypes.byref(size),
        None,
        0,
    ):
        return 1
    return level.value


def release_cache(banks):
    for bank in banks:
        bank.release()
    mx.clear_cache()


class WorkingMemory:
    def __init__(self, banks, gb, top_k):
        self.banks, self.gb, self.top_k = banks, gb, top_k
        requested = gb * 10**9
        recommended = mx.device_info().get("max_recommended_working_set_size")
        self.limit = min(requested, recommended or requested)
        self.allocate()

    def allocate(self):
        self.pressure = memory_pressure()
        self.next_check = time.monotonic() + 1
        small = self.gb == 5
        available = (
            self.limit - ProcessUsage.read().footprint - (224 if small else 384) * MIB
        )
        slots = min(
            min(b.num_experts for b in self.banks),
            available // sum(b.expert_bytes for b in self.banks),
        )
        if slots < self.top_k:
            raise MemoryError(
                "This conversation exceeds the Memory Saver target. Shorten its context or select more memory."
            )
        if self.pressure >= 4:
            slots = self.top_k
        elif self.pressure >= 2:
            slots = (slots + self.top_k) // 2
        self.chunk = slots // self.top_k
        group = 8 if slots >= 64 and not small else 1
        start = 0
        while start < len(self.banks):
            stop = start + 1
            while stop < min(start + group, len(self.banks)) and self.banks[
                stop
            ].follows_in_pack(self.banks[stop - 1]):
                stop += 1
            batch = self.banks[start:stop]
            arena = NativeArena(batch, slots, small)
            for i, bank in enumerate(batch):
                bank.slots = slots
                bank.expert_offset = i * bank.num_experts
                bank.arena = arena
            start = stop

    def check(self):
        if time.monotonic() < self.next_check:
            return
        self.next_check = time.monotonic() + 1
        pressure = memory_pressure()
        if (
            pressure > self.pressure and self.banks[0].slots > self.top_k
        ) or ProcessUsage.read().footprint > self.limit:
            release_cache(self.banks)
            self.allocate()
        self.pressure = pressure
