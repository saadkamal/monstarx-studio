"""Checks that Memory Saver can take back wrong guesses, for each kind of model with a draft.

A draft guesses several tokens ahead, and the model reads them all at once. When
one is wrong, the model's cache has to go back to the last one that was right.
How that works depends on the architecture: some keep keys and values, others a
state that every token changes.

This builds a tiny model of each kind with random weights, and lets a stand-in
for the draft guess, right three times out of four. The replies must be the ones
the model gives one token at a time. It downloads nothing and takes seconds.

Run it on a Mac, with the Python of each engine:

    python -I scripts/check-drafts.py

It checks the architectures that the engine has, and exits with 1 if any failed.
"""

import importlib.util
import random
import sys
from pathlib import Path

import mlx.core as mx
from mlx_lm.models.cache import make_prompt_cache

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "resources" / "engine"))
from memory_saver import targets  # noqa: E402
from memory_saver.chat import LastChat, Mark  # noqa: E402
from memory_saver.guesses import Guesses  # noqa: E402

PROMPT, REPLY, VOCABULARY, WINDOW = 37, 80, 300, 24
SIZE = {
    "hidden_size": 64,
    "num_hidden_layers": 8,
    "num_attention_heads": 4,
    "num_key_value_heads": 2,
    "head_dim": 16,
    "vocab_size": VOCABULARY,
    "intermediate_size": 128,
    "rms_norm_eps": 1e-6,
}
EXPERTS = {"num_experts": 16, "num_experts_per_tok": 4, "moe_intermediate_size": 32}
LINEAR = {
    **EXPERTS,
    "linear_num_value_heads": 4,
    "linear_num_key_heads": 2,
    "linear_key_head_dim": 16,
    "linear_value_head_dim": 16,
    "linear_conv_kernel_dim": 4,
    "shared_expert_intermediate_size": 64,
    "full_attention_interval": 4,
    "decoder_sparse_step": 1,
}
WINDOWS = {"sliding_window": WINDOW, "layer_types": ["sliding_attention", "full_attention"] * 4}
# Module, class in targets.py, the hidden states a draft reads, and the rest of the config.
MODELS = [
    ("qwen3_5", "Qwen3_5", [1, 4, 6], {"model_type": "qwen3_5_moe", **SIZE, **LINEAR}),
    (
        "gemma4_text",
        "Gemma4",
        [1, 4, 6],
        {
            "model_type": "gemma4_text",
            **SIZE,
            **WINDOWS,
            "num_kv_shared_layers": 0,
            "hidden_size_per_layer_input": 0,
            "global_head_dim": 16,
            "enable_moe_block": True,
            "num_experts": 16,
            "top_k_experts": 4,
            "moe_intermediate_size": 32,
            "use_double_wide_mlp": False,
        },
    ),
    (
        "inkling2",
        "Inkling2",
        [1, 5, 9, 14],
        {
            "model_type": "inkling2_loop",
            "text_config": {
                **SIZE,
                # A few rows of padding after the real vocabulary, as in the published model.
                "vocab_size": VOCABULARY + 20,
                "unpadded_vocab_size": VOCABULARY,
                "swa_num_attention_heads": 4,
                "swa_num_key_value_heads": 2,
                "swa_head_dim": 16,
                "sliding_window_size": WINDOW,
                "local_layer_ids": [0, 1, 3, 4, 6],
                "d_rel": 8,
                "rel_extent": 32,
                "log_scaling_n_floor": 32,
                "log_scaling_alpha": 0.1,
                "qk_l2_clip_threshold": 4.0,
                "rel_l2_clip_threshold": 8.0,
                "sconv_kernel_size": 4,
                "n_layers_per_attn_res_block": 2,
                "n_routed_experts": 16,
                "num_experts_per_tok": 4,
                "intermediate_size": 32,
                "mlp_gate_softcap": 4.0,
                "mlp_up_softcap": 25.0,
                "route_scale": 4.0,
                "final_logit_softcapping": 30.0,
                "loop_config": {"core_start": 2, "core_end": 5, "num_passes": 3, "gate_rank": 8},
            },
        },
    ),
]


class StandIn:
    """Guesses what the model said before, with a mistake now and then."""

    max_width = 8

    def __init__(self, target, layers, reply):
        self.target, self.layers, self.reply = target, layers, reply
        self.blocks = self.read = 0
        self.reset()

    def reset(self):
        self.kv, self.position = [], 0

    def append(self, states, count):
        if [s.shape[2] for s in states] != [SIZE["hidden_size"]] * self.layers:
            raise ValueError(f"the draft was shown {[s.shape for s in states]}")
        self.position += count

    def propose(self, anchor, most):
        at = self.position - PROMPT + 1
        guesses = [
            token if random.random() < 0.75 else (token + 1) % VOCABULARY
            for token in self.reply[at : at + most - 1]
        ]
        block = [anchor, *guesses][: random.randint(1, most)]
        self.blocks += 1
        self.read += len(block)
        return mx.array([block])


def scores(logits):
    return logits - mx.logsumexp(logits)


def check(name, kind, layer_ids, config) -> str:
    random.seed(0)
    mx.random.seed(0)
    module = importlib.import_module(f"mlx_lm.models.{name}")
    model = module.Model(module.ModelArgs.from_dict(config))
    mx.eval(model.parameters())
    prompt = [random.randrange(VOCABULARY) for _ in range(PROMPT)]

    expected, cache, tokens = [], make_prompt_cache(model), prompt
    for _ in range(REPLY):
        row = scores(model(mx.array([tokens]), cache=cache)[0, -1])
        tokens = [mx.argmax(row).item()]
        expected.append((tokens[0], row))

    target = getattr(targets, kind)(model, layer_ids)
    guesses = Guesses(StandIn(target, len(layer_ids), [t for t, _ in expected]), LastChat(), set())
    cache = make_prompt_cache(model)
    worst = 0
    # Twice, the second time from a mark at the end of the prompt.
    for again in (False, True):
        if again:
            mark.go_back()
        else:
            model(mx.array([prompt[:-1]]), cache=cache)
            guesses.read(cache, PROMPT - 1)
            mark = Mark(cache, PROMPT - 1, guesses.draft)
        row = scores(model(mx.array([prompt[-1:]]), cache=cache)[0, -1])
        guesses.read(cache, 1)
        first = mx.argmax(row).item()
        found = [(first, row), *guesses.reply(model, cache, None, first, REPLY - 1)]
        if [t for t, _ in found] != [t for t, _ in expected]:
            raise ValueError("the reply is not the one without a draft")
        worst = max(worst, *(mx.abs(a - b).max().item() for (_, a), (_, b) in zip(found, expected)))
    draft, kept = guesses.draft, 2 * (REPLY - 1)
    if worst > 1e-3:
        raise ValueError(f"the scores are off by {worst:.0e}")
    return f"kept {kept} of {draft.read} tokens in {draft.blocks} blocks, scores are off by {worst:.0e}"


def main() -> int:
    failed = checked = 0
    for name, kind, layer_ids, config in MODELS:
        if importlib.util.find_spec(f"mlx_lm.models.{name}") is None:
            continue
        checked += 1
        try:
            print(f"ok    {name}: {check(name, kind, layer_ids, config)}", flush=True)
        except Exception as error:  # noqa: BLE001 - report every model, then fail
            failed += 1
            print(f"FAIL  {name}: {type(error).__name__}: {error}", flush=True)
    print(f"{checked - failed} of {checked} kinds of model take back wrong guesses.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
