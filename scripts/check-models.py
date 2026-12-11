"""Checks that the models in the app's download list load in an engine, without downloading them.

For each model it fetches the small files (config, tokenizer, chat template)
and only the header of each weight file, which lists every tensor's name,
type and shape. It then builds the model in the engine with placeholder
weights of those shapes, the way the engine loads a real download, and has
the tokenizer format a chat. MLX evaluates lazily, so the placeholders take
no memory: checking a 70B model costs a few megabytes. It also checks that
the list's `vision` flag says whether the engine can show the model images.

Run it with the Python of the engine the models are listed for:

    python -I scripts/check-models.py src/main/library/catalog.json --engine main

It prints one line per model and exits with 1 if any failed.
"""

import argparse
import fnmatch
import json
import struct
import sys
import tempfile
import traceback
import urllib.request
from pathlib import Path

import mlx.core as mx
from mlx_lm import utils

HUB = "https://huggingface.co"
# The files the app downloads (isWantedFile in src/main/library/hub.ts): mlx-lm's own list, top level only.
PATTERNS = ["*.json", "model*.safetensors", "tokenizer.model", "*.tiktoken", "tiktoken.model", "*.txt", "*.jsonl", "*.jinja"]
DTYPES = {
    "BF16": mx.bfloat16, "F16": mx.float16, "F32": mx.float32, "F64": mx.float32,
    "U8": mx.uint8, "I8": mx.int8, "U16": mx.uint16, "I16": mx.int16,
    "U32": mx.uint32, "I32": mx.int32, "U64": mx.uint64, "I64": mx.int64, "BOOL": mx.bool_,
}
HEADERS = {"User-Agent": "monstarx-studio-model-check"}


def fetch(url: str, byte_range: tuple[int, int] | None = None) -> bytes:
    headers = dict(HEADERS)
    if byte_range:
        headers["Range"] = f"bytes={byte_range[0]}-{byte_range[1]}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=120) as response:
        return response.read()


def wanted(path: str) -> bool:
    return "/" not in path and any(fnmatch.fnmatch(path, pattern) for pattern in PATTERNS)


def tensor_specs(url: str) -> dict[str, tuple[str, list[int]]]:
    """Reads a safetensors header: eight bytes of length, then JSON."""
    (length,) = struct.unpack("<Q", fetch(url, (0, 7)))
    header = json.loads(fetch(url, (8, 8 + length - 1)))
    header.pop("__metadata__", None)
    return {name: (spec["dtype"], spec["shape"]) for name, spec in header.items()}


def check(entry: dict) -> str:
    build = entry["mlx"]
    repo, revision = build["repo"], build["revision"]
    tree = json.loads(fetch(f"{HUB}/api/models/{repo}/tree/{revision}?recursive=1"))
    files = [item for item in tree if item["type"] == "file" and wanted(item["path"])]
    size = sum(item["size"] for item in files)
    if size != build["sizeBytes"]:
        raise ValueError(f"the list says {build['sizeBytes']} bytes, the files add up to {size}")

    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        specs: dict[str, dict[str, tuple[str, list[int]]]] = {}
        for item in files:
            url = f"{HUB}/{repo}/resolve/{revision}/{item['path']}"
            if item["path"].endswith(".safetensors"):
                specs[item["path"]] = tensor_specs(url)
                (root / item["path"]).touch()
            else:
                (root / item["path"]).write_bytes(fetch(url))

        def placeholder_load(path, *args, **kwargs):
            tensors = specs[Path(path).name]
            return {name: mx.zeros(shape, DTYPES[dtype]) for name, (dtype, shape) in tensors.items()}

        real_load, mx.load = mx.load, placeholder_load
        try:
            model, config = utils.load_model(root, lazy=True, strict=True)
        finally:
            mx.load = real_load

        architecture = config.get("model_type")
        if architecture != build["architecture"]:
            raise ValueError(f"the list says {build['architecture']}, config.json says {architecture}")
        tokenizer = utils.load_tokenizer(root)
        prompt = tokenizer.apply_chat_template(
            [{"role": "user", "content": "Hello"}], add_generation_prompt=True, tokenize=False
        )
        images = takes_images(json.loads((root / "config.json").read_text()))
        if images != entry["capabilities"]["vision"]:
            raise ValueError(f"the list says vision is {entry['capabilities']['vision']}, the engine says {images}")
        tensors = sum(len(t) for t in specs.values())
        reads = "text and images" if images else "text"
        return f"{tensors} tensors, prompt of {len(tokenizer.encode(prompt))} tokens, reads {reads}"


def takes_images(config: dict) -> bool:
    """Whether the engine shows the model images: it has an image processor for it."""
    try:
        from mlx_lm.processors import load_processor
    except ImportError:  # an engine from before mlx-lm read images
        return False
    return load_processor(config) is not None


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("catalog", type=Path)
    parser.add_argument("--engine", default="main", help="check the models listed for this engine")
    parser.add_argument("--only", nargs="*", help="check only these model ids")
    args = parser.parse_args()

    models = json.loads(args.catalog.read_text())["models"]
    entries = [e for e in models if "mlx" in e and e["mlx"].get("engine", "main") == args.engine]
    if args.only:
        entries = [e for e in entries if e["id"] in args.only]
    failed = 0
    for entry in entries:
        try:
            print(f"ok    {entry['id']}: {check(entry)}", flush=True)
        except Exception as error:  # noqa: BLE001 - report every model, then fail
            failed += 1
            reason = traceback.format_exception_only(error)[-1].strip()
            print(f"FAIL  {entry['id']}: {reason}", flush=True)
    print(f"{len(entries) - failed} of {len(entries)} models load in this engine.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
