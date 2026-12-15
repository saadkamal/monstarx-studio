# Copyright © 2026 MLX Contributors

"""DFlash2 proposals and recurrent-cache rollback for one Qwen4 request."""

import json
from dataclasses import dataclass
from pathlib import Path

import mlx.core as mx
import mlx.nn as nn

from mlx_lm.layers.recurrent import gated_delta_update
from mlx_lm.models.cache import ArraysCache


class DFlash2:
    def __init__(self, path: Path, target, weight_loader=mx.load):
        config = json.loads((path / "config.json").read_text())
        draft = config["dflash_config"]
        if (
            config["architectures"] != ["DFlash2DraftModel"]
            or not config["is_causal"]
            or not config["rope_is_neox_style"]
            or config["layer_types"]
            != ["sliding_attention"] * config["num_hidden_layers"]
            or draft["conv_kernel_size"] != 2
            or target.args.text.hidden_size != config["hidden_size"]
            or target.args.text.vocab_size != config["vocab_size"]
        ):
            raise ValueError("Expected the causal Qwen4-35B-A3B DFlash2 drafter")

        self.target = target
        self.window = config["sliding_window"]
        self.layers = config["num_hidden_layers"]
        self.heads = config["num_attention_heads"]
        self.kv_heads = config["num_key_value_heads"]
        self.dim = config["head_dim"]
        self.theta = config["rope_theta"]
        self.eps = config["rms_norm_eps"]
        self.group = draft["conv_group_size"]
        self.groups = config["hidden_size"] // self.group
        self.top_k = draft["selector_top_k"]
        self.max_width = draft["block_size"]
        self.mask_id = draft["mask_token_id"]
        # Qwen4 mixes the output streams at the next layer's attention input.
        self.taps = [i + 1 for i in draft["target_layer_ids"]]
        if not self.taps or max(self.taps) >= len(target.layers):
            raise ValueError("Draft feature layers do not match the target")
        self.weights = weight_loader(str(path / "model.safetensors"))
        self.matrices = {}
        for name in list(self.weights):
            if self.weights[name].ndim == 2:
                self.matrices[name] = mx.quantize(
                    self.weights.pop(name), group_size=64, bits=4
                )
        mx.eval(self.weights, self.matrices)
        mx.clear_cache()
        self.reset()

    def reset(self):
        self.kv = [None] * self.layers
        self.position = 0

    def linear(self, x, name):
        return mx.quantized_matmul(
            x, *self.matrices[name + ".weight"], transpose=True, group_size=64, bits=4
        )

    def rows(self, name, indices):
        parts = self.matrices[name]
        return mx.dequantize(*(part[indices] for part in parts), group_size=64, bits=4)

    def norm(self, x, name):
        return mx.fast.rms_norm(x, self.weights[name + ".weight"], self.eps)

    def rotary(self, x, offset):
        return mx.fast.rope(
            x, self.dim, traditional=False, base=self.theta, scale=1.0, offset=offset
        )

    def keys_values(self, x, name, offset):
        shape = (*x.shape[:2], self.kv_heads, self.dim)
        k = self.norm(self.linear(x, name + ".k_proj").reshape(shape), name + ".k_norm")
        v = self.linear(x, name + ".v_proj").reshape(shape)
        return self.rotary(k.transpose(0, 2, 1, 3), offset), v.transpose(0, 2, 1, 3)

    def append(self, cache, count):
        hidden = mx.concatenate(
            [cache[i].draft_hidden[:, :count] for i in self.taps], axis=-1
        )
        for i in self.taps:
            cache[i].draft_hidden = None
        offset = self.position + max(0, count - self.window)
        ctx = self.norm(self.linear(hidden[:, -self.window :], "fc"), "hidden_norm")
        for i, previous in enumerate(self.kv):
            k, v = self.keys_values(ctx, f"layers.{i}.self_attn", offset)
            if previous is not None:
                k = mx.concatenate([previous[0], k], axis=2)
                v = mx.concatenate([previous[1], v], axis=2)
            self.kv[i] = (
                mx.contiguous(k[:, :, -self.window :]),
                mx.contiguous(v[:, :, -self.window :]),
            )
        self.position += count

    def convolve(self, x, dynamic, base):
        values = x.reshape(*x.shape[:2], self.groups, self.group)
        previous = mx.concatenate(
            [mx.zeros_like(values[:, :1]), values[:, :-1]], axis=1
        )
        coeff = base.reshape(1, 1, 2, self.groups, self.group) + dynamic[..., None]
        return (values * coeff[:, :, 0] + previous * coeff[:, :, 1]).reshape(x.shape)

    def convolution_input(self, x, name, norm):
        x = self.norm(x, norm)
        dynamic = self.linear(x, name + ".kernel_projection").reshape(
            *x.shape[:2], 2, 2, self.groups
        )
        base = self.weights[name + ".base_kernel"]
        return self.convolve(x, dynamic[:, :, 0], base[0]), dynamic[:, :, 1], base[1]

    def propose(self, anchor, width, *, adaptive=True, check_first=False):
        ids = mx.array([[anchor] + [self.mask_id] * (width - 1)])
        x = self.target.model.embed_tokens(ids)
        history = self.kv[0][0].shape[2]
        distance = (history + mx.arange(width)[:, None]) - mx.arange(history + width)
        mask = (distance >= 0) & (distance < self.window)
        for i, (past_k, past_v) in enumerate(self.kv):
            layer = f"layers.{i}"
            h, dynamic, base = self.convolution_input(
                x, layer + ".attention_conv", layer + ".input_layernorm"
            )
            attn = layer + ".self_attn"
            q = self.linear(h, attn + ".q_proj").reshape(1, width, self.heads, self.dim)
            q = self.rotary(
                self.norm(q, attn + ".q_norm").transpose(0, 2, 1, 3), self.position
            )
            k, v = self.keys_values(h, attn, self.position)
            h = mx.fast.scaled_dot_product_attention(
                q,
                mx.concatenate([past_k, k], axis=2),
                mx.concatenate([past_v, v], axis=2),
                scale=self.dim**-0.5,
                mask=mask,
            )
            h = self.linear(
                h.transpose(0, 2, 1, 3).reshape(1, width, -1), attn + ".o_proj"
            )
            x = x + self.convolve(h, dynamic, base)
            h, dynamic, base = self.convolution_input(
                x, layer + ".mlp_conv", layer + ".post_attention_layernorm"
            )
            h = nn.silu(self.linear(h, layer + ".mlp.gate_proj")) * self.linear(
                h, layer + ".mlp.up_proj"
            )
            x = x + self.convolve(
                self.linear(h, layer + ".mlp.down_proj"), dynamic, base
            )

        h = self.norm(x[:, 1:], "norm")
        logits = self.target.lm_head(h)
        choices = mx.argpartition(logits, -self.top_k, axis=-1)[..., -self.top_k :]
        scores = mx.take_along_axis(logits, choices, axis=-1)
        features = self.linear(h, "candidate_selector.hidden_projection")
        successors = self.rows("candidate_selector.successor_codebook", choices)
        path = [ids[:, 0]]
        margins = []
        first_check = 0 if check_first else 1
        for i in range(width - 1):
            pair = (
                self.rows("candidate_selector.predecessor_codebook", path[-1])
                * features[:, i]
            )
            ranked = scores[:, i] + (pair[:, None] * successors[:, i]).sum(-1)
            best = mx.argmax(ranked, axis=-1)
            if adaptive and i >= first_check:
                ordered = mx.sort(ranked, axis=-1)
                margins.append(ordered[:, -1] - ordered[:, -2])
            path.append(mx.take_along_axis(choices[:, i], best[:, None], axis=-1)[:, 0])
        block = mx.stack(path, axis=1)
        if margins:
            # The target supplies the next token at the first uncertain slot.
            threshold = 0.8 if check_first else 0.75
            for slot, gap in enumerate(
                mx.stack(margins, axis=1)[0].tolist(), start=first_check + 1
            ):
                if gap < threshold:
                    return block[:, :slot]
        return block


@dataclass
class RecurrentTape:
    """Keep the projected inputs until the target chooses an accepted prefix."""

    delta: tuple | None = None
    ple_conv: tuple | None = None
    ngram: tuple | None = None

    def restore_prefix(self, cache, count):
        layer, conv, q, k, v, a, b, state, mask = self.delta
        keep = layer.conv_kernel_size - 1
        cache[0] = mx.contiguous(conv[:, count : count + keep])
        _, cache[1] = gated_delta_update(
            q[:, :count],
            k[:, :count],
            v[:, :count],
            a[:, :count],
            b[:, :count],
            layer.A_log,
            layer.dt_bias,
            state,
            mask=None if mask is None else mask[:, :count],
            use_kernel=not layer.training,
        )
        if self.ple_conv is not None:
            history, keep = self.ple_conv
            cache[2] = mx.contiguous(history[:, count : count + keep])
        if self.ngram is not None:
            history, keep, eos = self.ngram
            cache[3] = mx.contiguous(history[:, count : count + keep]) ^ eos


def begin_verification(cache):
    for layer in cache:
        if isinstance(layer, ArraysCache):
            layer.verification_tape = RecurrentTape()


def finish_verification(cache, count, width):
    for layer in cache:
        if isinstance(layer, ArraysCache):
            if count < width:
                layer.verification_tape.restore_prefix(layer, count)
            del layer.verification_tape
        elif count < width:
            # Only the attention and indexer KV caches advance on text.
            # The optional third entry tracks image positions and cannot trim.
            for kv in layer.caches[:2]:
                kv.trim(width - count)
