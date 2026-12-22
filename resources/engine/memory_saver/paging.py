# Copyright © 2026 MLX Contributors
"""Load Qwen4 with its experts and its lookup tables left on the SSD."""

import fcntl
import json
import os
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from functools import lru_cache

import mlx.core as mx
import mlx.nn as nn
import numpy as np

from . import qwen4
from .experts import Checkpoint, ExpertLayer
from .system import MIB, safetensors_header

PARTS = ("weight", "scales", "biases")
DTYPES = {
    "U32": (np.uint32, mx.uint32),
    "BF16": (np.uint16, mx.bfloat16),
    "F16": (np.float16, mx.float16),
    "F32": (np.float32, mx.float32),
}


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


def uncached_weights(path, checkpoint=None, leave_lazy=()):
    """Read resident weights without storing a second copy in the file cache."""
    checkpoint = checkpoint or Checkpoint()
    weights = checkpoint.load(str(path))
    for name, array in weights.items():
        if any(part in name for part in leave_lazy) or not array.nbytes:
            continue
        source = checkpoint.source(array)
        if source is None:
            raise ValueError(f"Unexpected safetensors size for {name}")
        weights[name] = source.read(array)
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
                for s in (".ngram_embedding.", ".embed_tokens.")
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


def load_target(path, stack, small):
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
    checkpoint = Checkpoint()
    for shard in sorted(path.glob("model*.safetensors")):
        weights.update(uncached_weights(shard, checkpoint, leave_lazy=lazy))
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
    layers = []
    for layer in model.layers:
        layer.mlp.switch_mlp = ExpertLayer(
            layer.mlp.switch_mlp, checkpoint, (layer.mlp, "gate")
        )
        layers.append(layer.mlp.switch_mlp)
    if len({layer.layout for layer in layers}) != 1:
        raise ValueError("Memory Saver requires expert layers of one layout.")
    mx.eval(model.parameters())
    mx.clear_cache()
    return model, layers, config
