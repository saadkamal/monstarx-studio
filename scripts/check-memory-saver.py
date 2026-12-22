"""Checks that Memory Saver runs the mixture-of-experts models in the app's download list.

It downloads no weights. For each model it fetches the config and the headers
of the weight files, keeps the first layers, enough to have one of every kind,
and writes files with the same names, types and shapes that hold random
numbers. It then runs that short model twice: whole, the way mlx-lm does, and
with Memory Saver holding a small share of the experts. Both must predict the
same, for a prompt, for a reply, and for a next message that carries on from
what Memory Saver kept of the chat.

Random weights say nothing about a model's answers. They do show that every
expert is found in the files, read from the right place and used for the right
token, for each architecture as it is really published.

Run it on a Mac, with the Python of the engine the models are listed for. The
largest model takes about 8 GB of memory and disk space for a moment:

    python -I scripts/check-memory-saver.py src/main/library/catalog.json --engine main

It prints one line per model and exits with 1 if any failed.
"""

import argparse
import importlib.util
import json
import re
import sys
import tempfile
import traceback
import zlib
from pathlib import Path

import mlx.core as mx
import numpy as np
from mlx_lm import utils
from mlx_lm.models.cache import make_prompt_cache

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "resources" / "engine"))
from memory_saver import chat, experts  # noqa: E402

spec = importlib.util.spec_from_file_location("check_models", HERE / "check-models.py")
check_models = importlib.util.module_from_spec(spec)
spec.loader.exec_module(check_models)

LAYER = re.compile(r"\blayers\.(\d+)\.")
# Qwen4 has a runtime of its own.
OWN_RUNTIME = {"qwen4_moe"}
PROMPT, STEP, REPLY, NEXT, VOCABULARY = 768, 256, 12, 244, 1000
# The largest share of its experts that a model gets here.
SHARE = 0.15
# How many tokens at the end of a prompt the next one writes differently.
CHANGED = 4


def layer_of(name: str) -> int | None:
    match = None if experts.MEDIA.search(name) else LAYER.search(name)
    return int(match.group(1)) if match else None


def shorten(config: dict, specs: dict) -> tuple[dict, dict, int, int]:
    """The config and tensors of the model's first layers, up to one of every kind."""
    config = json.loads(json.dumps(config))
    text = next((config[k] for k in ("text_config", "llm_config") if k in config), config)
    count = text["num_hidden_layers"]
    per_layer = {k: v for k, v in text.items() if isinstance(v, (list, str)) and len(v) == count}
    kinds: list[set] = [set() for _ in range(count)]
    for name, (dtype, shape) in specs.items():
        layer = layer_of(name)
        if layer is not None and layer < count:
            kinds[layer].add((LAYER.sub("", name), dtype, tuple(shape)))
    signatures = [(frozenset(kind), *(json.dumps(v[i]) for v in per_layer.values())) for i, kind in enumerate(kinds)]
    keep = 1 + max(signatures.index(signature) for signature in set(signatures))
    text["num_hidden_layers"] = keep
    text.update({k: v[:keep] for k, v in per_layer.items()})
    kept = {name: spec for name, spec in specs.items() if (layer_of(name) or 0) < keep}
    return config, kept, keep, count


def random_weights(specs: dict, group_size: int) -> dict:
    """Numbers around zero, of a size that keeps a deep network from overflowing."""
    weights = {}
    for name, (dtype, shape) in specs.items():
        kind = check_models.DTYPES[dtype]
        prefix, _, part = name.rpartition(".")
        if f"{prefix}.scales" in specs and part in ("weight", "scales", "biases"):
            columns = specs[f"{prefix}.scales"][1][-1] * group_size
            bits = specs[f"{prefix}.weight"][1][-1] * 32 // columns
            step = 2 / columns**0.5 / 2**bits
            if kind == mx.uint8:  # Eight-bit floats, or powers of two when there is no shared scale.
                low, high = (100, 120) if f"{prefix}.global_scale" in specs else (119, 122)
                weights[name] = mx.random.randint(low, high, shape, mx.uint8)
            elif part == "weight":
                weights[name] = mx.random.randint(0, 2**32 - 1, shape, mx.uint32)
                if f"{prefix}.biases" not in specs:  # Floats, whose highest code is not a number.
                    weights[name] &= 0xFEFEFEFE
            else:
                # The same scales again for the biases, which centre the weights on zero.
                scales = step * mx.random.uniform(0.5, 1.5, shape, key=mx.random.key(zlib.crc32(prefix.encode())))
                weights[name] = (scales if part == "scales" else -scales * (2**bits - 1) / 2).astype(kind)
        elif part == "global_scale":
            weights[name] = mx.random.uniform(0.15, 0.35, shape).astype(kind)
        elif len(shape) < 2 and part != "bias":
            weights[name] = mx.random.uniform(0.8, 1.2, shape).astype(kind)
        else:
            weights[name] = (mx.random.normal(shape) / max(shape[-1], 1) ** 0.5).astype(kind)
    return weights


def run(model, cache, tokens, step=STEP) -> np.ndarray:
    """What the model predicts after each token, read in steps as a prompt is."""
    found = []
    for start in range(0, len(tokens), step):
        logits = model(mx.array(tokens[start : start + step])[None], cache=cache)
        found.append(logits[0, :, :VOCABULARY].astype(mx.float32))
        mx.eval(found, [entry.state for entry in cache])
    return np.array(mx.concatenate(found))


class Noted:
    """An expert module that notes the kind of input it gets."""

    def __init__(self, module):
        self.module = module

    def __call__(self, x, indices):
        self.width, self.dtype, self.chosen = x.shape[-1], x.dtype, indices.shape[-1]
        return self.module(x, indices)


def row_errors(output, expected) -> mx.array:
    """How far off the output of each token's each expert is, relative to its size."""
    output, expected = (a.astype(mx.float32).reshape(-1, a.shape[-1]) for a in (output, expected))
    return mx.linalg.norm(output - expected, axis=-1) / mx.linalg.norm(expected, axis=-1)


def difference(a: np.ndarray, b: np.ndarray) -> float:
    if not (np.isfinite(a).all() and np.isfinite(b).all()):
        raise ValueError("the predictions are not numbers")
    return float(np.sqrt(np.mean((a - b) ** 2)) / a.std())


def check(entry: dict, folder: Path) -> str:
    repo, revision = entry["mlx"]["repo"], entry["mlx"]["revision"]
    base = f"{check_models.HUB}/{repo}/resolve/{revision}"
    tree = json.loads(check_models.fetch(f"{check_models.HUB}/api/models/{repo}/tree/{revision}"))
    specs = {}
    for item in tree:
        if item["path"].endswith(".safetensors") and check_models.wanted(item["path"]):
            specs |= check_models.tensor_specs(f"{base}/{item['path']}")
    config = json.loads(check_models.fetch(f"{base}/config.json"))
    config, specs, kept, count = shorten(config, specs)
    quantization = config.get("quantization") or config.get("quantization_config") or {}
    mx.random.seed(0)
    # Two files, since a model's experts are usually spread over several.
    names = sorted(specs)
    for i, part in enumerate((names[::2], names[1::2])):
        weights = random_weights({name: specs[name] for name in specs}, quantization.get("group_size", 64))
        mx.save_safetensors(str(folder / f"model-{i}.safetensors"), {name: weights[name] for name in part})
        del weights
    (folder / "config.json").write_text(json.dumps(config))
    mx.clear_cache()

    rng = np.random.default_rng(0)
    prompt = rng.integers(0, VOCABULARY, PROMPT).tolist()
    reply = rng.integers(0, VOCABULARY, REPLY).tolist()
    follow_up = [*prompt[:-CHANGED], *rng.integers(0, VOCABULARY, NEXT).tolist()]

    def outputs(model) -> list[np.ndarray]:
        cache = make_prompt_cache(model)
        found = [run(model, cache, prompt)]
        for token in reply:
            found.append(run(model, cache, [token]))
        return found

    model, _ = utils.load_model(folder, lazy=True)
    whole = outputs(model)
    # Splitting a prompt differently rounds differently, so take the same steps.
    cache = make_prompt_cache(model)
    plain = chat.only_plain(cache)
    kept_tokens = PROMPT - (CHANGED if plain else chat.REPLY_START)
    run(model, cache, follow_up[:kept_tokens])
    whole_next = run(model, cache, follow_up[kept_tokens:])
    # How much the whole model's own predictions depend on that rounding.
    rounding = difference(whole[0], run(model, make_prompt_cache(model), prompt, STEP - 56))
    # Random weights send most tokens to the same few experts. So also give each
    # expert layer tokens for all of its experts, a prompt step and one at a
    # time, and see how far off it is when every expert is taken for the next.
    found = experts.find_experts(model)
    layers = [Noted(module) for _, _, module, _ in found]
    for (parent, attribute, *_), layer in zip(found, layers, strict=True):
        setattr(parent, attribute, layer)
    run(model, make_prompt_cache(model), reply[:1])
    calls, mistake = [], float("inf")
    for i, layer in enumerate(layers):
        total = experts.expert_arrays(layer.module)[0][2].shape[0]
        for tokens in (STEP, 1, 1, 1):
            x = mx.random.normal((1, tokens, layer.width)).astype(layer.dtype)
            indices = mx.argsort(mx.random.uniform(shape=(1, tokens, total)))[..., : layer.chosen]
            output, wrong = layer.module(x, indices), layer.module(x, (indices + 1) % total)
            mistake = min(mistake, row_errors(wrong, output).min().item())
            calls.append((i, x, indices, output))
    used = max(np.unique(np.array(indices)).size for _, _, indices, _ in calls)
    del model, found, layers, layer, parent
    mx.clear_cache()

    with experts.Checkpoint() as checkpoint:
        model, _ = utils.load_model(folder, lazy=True)
    paging = experts.ExpertPaging(model, checkpoint, 5)
    memory = paging.memory
    paging.measure(STEP, lambda _: 0)
    # Alike layers share a cache. It must not hold all the experts of one layer.
    share = min(SHARE, *(0.75 / len(alike) for alike in memory.alike_layers()))

    def allocate(_reserve=0):
        if memory.caches:
            return
        for alike in memory.alike_layers():
            memory.caches.append(experts.ExpertCache(alike, max(1, int(share * alike[0].count * len(alike)))))

    memory.allocate, memory.limit = allocate, float("inf")
    memory.allocate()
    slots, total = sum(c.slots for c in memory.caches), sum(layer.count for layer in memory.layers)
    if used <= max(cache.slots for cache in memory.caches):
        raise ValueError("all experts of a prompt step fit, so it was not done in groups")
    error = max(row_errors(memory.layers[i](x, indices), output).max().item() for i, x, indices, output in calls)
    del calls
    paged = outputs(model)
    ahead = sum(cache.bank.counts()[2] for cache in memory.caches)
    memory.release()

    # The chat as the server runs it: a prompt, a reply, then a next message
    # that keeps the prompt but not the reply.
    cache, rest = paging.chat.fetch(None, prompt)
    cache = make_prompt_cache(model)
    options = {"prompt_cache": cache}
    rest = paging.process_prompt(mx.array(rest), model, len(rest), REPLY, options)
    run(model, cache, rest.tolist())
    for token in reply:
        run(model, cache, [token])
    paging.chat.insert(None, [*prompt, *reply], cache)
    cache, rest = paging.chat.fetch(None, follow_up)
    if cache is None or len(rest) != len(follow_up) - kept_tokens:
        raise ValueError(f"{len(rest)} of {len(follow_up)} tokens of the next message had to be read again")
    paged_next = run(model, cache, rest)
    memory.release()

    worst = max(difference(a, b) for a, b in zip(whole, paged, strict=True))
    worst_next = difference(whole_next, paged_next)
    result = (
        f"{kept} of {count} layers, {slots} of {total} experts in memory, {ahead} read ahead. Experts are off by {error:.0e}, "
        f"a wrong one would be by {mistake:.0e}. Predictions are off by {worst:.0e}, for the next message by "
        f"{worst_next:.0e}, and by {rounding:.0e} when a prompt is only split differently"
    )
    if rounding > 0.1:  # Then only the experts themselves can be compared.
        result += ". With random weights this model turns rounding into other predictions"
    if not error < mistake / 10 or max(worst, worst_next) > 3 * rounding:
        raise ValueError(result)
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("catalog", type=Path)
    parser.add_argument("--engine", default="main", help="check the models listed for this engine")
    parser.add_argument("--only", nargs="*", help="check only these model ids")
    parser.add_argument("--trace", action="store_true", help="print where a failure happened")
    args = parser.parse_args()

    entries = [
        e
        for e in json.loads(args.catalog.read_text())["models"]
        if "mlx" in e
        and e["mlx"].get("engine", "main") == args.engine
        and e["parameters"]["active"]
        and e["mlx"]["architecture"] not in OWN_RUNTIME
        and (not args.only or e["id"] in args.only)
    ]
    failed = 0
    for entry in entries:
        try:
            with tempfile.TemporaryDirectory() as folder:
                print(f"ok    {entry['id']}: {check(entry, Path(folder))}", flush=True)
        except Exception as error:  # noqa: BLE001 - report every model, then fail
            failed += 1
            if args.trace:
                traceback.print_exc()
            print(f"FAIL  {entry['id']}: {traceback.format_exception_only(error)[-1].strip()}", flush=True)
        mx.clear_cache()
    print(f"{len(entries) - failed} of {len(entries)} models run with Memory Saver.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
