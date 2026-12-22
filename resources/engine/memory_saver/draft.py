# Copyright © 2026 MLX Contributors

"""Small models that guess the next tokens of a larger one: DFlash and DFlash2.

A draft reads some of the large model's hidden states and fills in a block of
masked tokens in one pass. DFlash2 adds convolutions within the block, and picks
a path through the best candidates of each slot in place of the best of each.
"""

import json
from pathlib import Path

import mlx.core as mx
import mlx.nn as nn

from mlx_lm.layers.rope import initialize_rope

# How much of the text a draft looks back on, when it was trained without a limit.
WINDOW = 2048
# What a pass through the large model takes before its first token, in tokens, by
# preset. With less memory, every token waits longer for the SSD.
PASS = {5: 1, 10: 2.5, 15: 4}
KINDS = {"DFlashDraftModel", "DFlash2DraftModel"}
# Copies of the large model's own weights, which some drafts come with.
SHARED = {"embed_tokens.weight", "lm_head.weight"}


class DFlash:
    """`target` gives it the large model's embeddings and output head."""

    def __init__(self, path: Path, target, gb, weight_loader=mx.load):
        config = json.loads((path / "config.json").read_text())
        draft = config["dflash_config"]
        if (
            config["architectures"][0] not in KINDS
            or not config.get("rope_is_neox_style", True)
            or draft.get("conv_kernel_size", 2) != 2
            or (target.hidden_size, target.vocab_size)
            != (config["hidden_size"], config["vocab_size"])
        ):
            raise ValueError("This draft does not fit the model.")

        self.target, self.start = target, PASS[gb]
        self.causal = config.get("is_causal", False)
        self.window = config.get("sliding_window") or WINDOW
        self.layers = config["num_hidden_layers"]
        self.heads = config["num_attention_heads"]
        self.kv_heads = config["num_key_value_heads"]
        self.dim = config["head_dim"]
        self.eps = config["rms_norm_eps"]
        rope = config.get("rope_scaling") or config.get("rope_parameters")
        base = config.get("rope_theta") or rope["rope_theta"]
        self.rotary = initialize_rope(
            self.dim, base, False, rope, config["max_position_embeddings"]
        )
        self.max_width = draft.get("block_size") or config["block_size"]
        self.mask_id = draft["mask_token_id"]
        self.group = draft.get("conv_group_size")
        self.top_k = draft.get("selector_top_k")
        self.softcap = draft.get("final_logit_softcapping") or config.get(
            "final_logit_softcapping"
        )
        self.softcap_last = draft.get("selector_softcap_mode") == "after_correction"
        self.weights = weight_loader(str(path / "model.safetensors"))
        self.matrices = {}
        for name in list(self.weights):
            if name in SHARED:
                del self.weights[name]
            elif self.weights[name].ndim == 2:
                self.matrices[name] = mx.quantize(
                    self.weights.pop(name), group_size=64, bits=4
                )
        mx.eval(self.weights, self.matrices)
        mx.clear_cache()
        self.reset()

    def reset(self):
        self.kv = [None] * self.layers
        self.position = 0

    def context_layers(self):
        """What each token of a chat adds to its keys and values, and for how many."""
        return [(2 * 2 * self.kv_heads * self.dim, self.window)] * self.layers

    def linear(self, x, name):
        x = mx.quantized_matmul(
            x, *self.matrices[name + ".weight"], transpose=True, group_size=64, bits=4
        )
        bias = self.weights.get(name + ".bias")
        return x if bias is None else x + bias

    def rows(self, name, indices):
        parts = self.matrices[name]
        return mx.dequantize(*(part[indices] for part in parts), group_size=64, bits=4)

    def norm(self, x, name):
        return mx.fast.rms_norm(x, self.weights[name + ".weight"], self.eps)

    def cap(self, scores):
        return self.softcap * mx.tanh(scores / self.softcap) if self.softcap else scores

    def keys_values(self, x, name, offset):
        shape = (*x.shape[:2], self.kv_heads, self.dim)
        k = self.norm(self.linear(x, name + ".k_proj").reshape(shape), name + ".k_norm")
        v = self.linear(x, name + ".v_proj").reshape(shape)
        return self.rotary(k.transpose(0, 2, 1, 3), offset), v.transpose(0, 2, 1, 3)

    def append(self, states, count):
        """Take in the large model's hidden states for the next `count` tokens."""
        hidden = mx.concatenate([state[:, :count] for state in states], axis=-1)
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

    def attention(self, x, name, past, mask):
        width = x.shape[1]
        q = self.linear(x, name + ".q_proj").reshape(1, width, self.heads, self.dim)
        q = self.norm(q, name + ".q_norm").transpose(0, 2, 1, 3)
        k, v = self.keys_values(x, name, self.position)
        x = mx.fast.scaled_dot_product_attention(
            self.rotary(q, self.position),
            mx.concatenate([past[0], k], axis=2),
            mx.concatenate([past[1], v], axis=2),
            scale=self.dim**-0.5,
            mask=mask,
        )
        return self.linear(x.transpose(0, 2, 1, 3).reshape(1, width, -1), name + ".o_proj")

    def mlp(self, x, name):
        gate = nn.silu(self.linear(x, name + ".gate_proj"))
        return self.linear(gate * self.linear(x, name + ".up_proj"), name + ".down_proj")

    def convolve(self, x, dynamic, base):
        """Mix each slot with the one before it, by weights that depend on the slot."""
        values = x.reshape(*x.shape[:2], -1, self.group)
        previous = mx.concatenate(
            [mx.zeros_like(values[:, :1]), values[:, :-1]], axis=1
        )
        coeff = base.reshape(1, 1, 2, -1, self.group) + dynamic[..., None]
        return (values * coeff[:, :, 0] + previous * coeff[:, :, 1]).reshape(x.shape)

    def around(self, x, name, run):
        """Run a part of a layer between its two convolutions, if it has them."""
        if self.group is None:
            return run(x)
        dynamic = self.linear(x, name + ".kernel_projection").reshape(
            *x.shape[:2], 2, 2, -1
        )
        base = self.weights[name + ".base_kernel"]
        x = run(self.convolve(x, dynamic[:, :, 0], base[0]))
        return self.convolve(x, dynamic[:, :, 1], base[1])

    def propose(self, anchor, most):
        """Guess up to `most` tokens, the first of which is the known `anchor`.

        It stops where another guess would no longer make the reply faster, by
        the chance that it and all before it are right.
        """
        # A draft that sees the whole block was trained on blocks of one size.
        width = most if self.causal else self.max_width
        ids = mx.array([[anchor] + [self.mask_id] * (width - 1)])
        x = self.target.embed(ids)
        history = self.kv[0][0].shape[2]
        distance = (history + mx.arange(width)[:, None]) - mx.arange(history + width)
        mask = distance < self.window
        if self.causal:
            mask = mask & (distance >= 0)
        for i, past in enumerate(self.kv):
            layer = f"layers.{i}."
            x = x + self.around(
                self.norm(x, layer + "input_layernorm"),
                layer + "attention_conv",
                lambda h: self.attention(h, layer + "self_attn", past, mask),
            )
            x = x + self.around(
                self.norm(x, layer + "post_attention_layernorm"),
                layer + "mlp_conv",
                lambda h: self.mlp(h, layer + "mlp"),
            )
        h = self.norm(x[:, 1:most], "norm")
        logits = self.target.head(h).astype(mx.float32)
        if self.top_k is None:
            logits = self.cap(logits)
            guesses = mx.argmax(logits, axis=-1)
            chances = mx.exp(logits.max(axis=-1) - mx.logsumexp(logits, axis=-1))
        else:
            guesses, chances = self.best_path(ids[:, 0], h, logits)
        # How many tokens a block of each size is expected to give, for its time.
        expected = 1 + mx.cumsum(mx.cumprod(chances, axis=1), axis=1)[0]
        rates = mx.concatenate(
            [mx.array([1 / (self.start + 1)]), expected / (self.start + mx.arange(2, most + 1))]
        )
        count = mx.argmax(rates)
        mx.eval(guesses, count)
        return mx.concatenate([ids[:, :1], guesses[:, : count.item()]], axis=1)

    def best_path(self, last, h, logits):
        """Pick the best candidate of each slot, given the one picked before it."""
        choices = mx.argpartition(logits, -self.top_k, axis=-1)[..., -self.top_k :]
        scores = mx.take_along_axis(logits, choices, axis=-1)
        if not self.softcap_last:
            scores = self.cap(scores)
        features = self.linear(h, "candidate_selector.hidden_projection")
        successors = self.rows("candidate_selector.successor_codebook", choices)
        path, chances = [], []
        for i in range(h.shape[1]):
            pair = (
                self.rows("candidate_selector.predecessor_codebook", last)
                * features[:, i]
            )
            ranked = scores[:, i] + (pair[:, None] * successors[:, i]).sum(-1)
            if self.softcap_last:
                ranked = self.cap(ranked)
            best = mx.argmax(ranked, axis=-1)
            last = mx.take_along_axis(choices[:, i], best[:, None], axis=-1)[:, 0]
            path.append(last)
            chances.append(mx.softmax(ranked, axis=-1).max(axis=-1))
        return mx.stack(path, axis=1), mx.stack(chances, axis=1)
