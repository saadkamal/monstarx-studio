"""Checks that the models in the app's download list load in an engine, without downloading them.

For each model it fetches the small files (config, tokenizer, chat template)
and only the header of each weight file, which lists every tensor's name,
type and shape. It then builds the model in the engine with placeholder
weights of those shapes, the way the engine loads a real download, and has
the tokenizer format a chat. MLX evaluates lazily, so the placeholders take
no memory: checking a 70B model costs a few megabytes. It also checks that
the list's `vision` flag says whether the engine can show the model images.

It then checks that the app can read the model's replies. The chat template
writes a reply with known reasoning and a known answer in the model's own
format, which the engine then reads the way it reads a generated one: token
by token through the detokenizer and the reply parser, with the app's
changes from resources/engine/mlx_server.py. The reasoning and the answer must
come back apart and unchanged, with no special tokens left in them, and the
reply must end on a token the engine stops at. A model whose reasoning would
show up in its answer, or whose replies would never end, fails here. The
engine must also read a tool call the way the template writes it. If it has no
parser for the calls of a model that uses tools, the list must say so, with
`"tools": false` in the model's `mlx` build.

Run it with the Python of the engine the models are listed for:

    python -I scripts/check-models.py src/main/library/catalog.json --engine main

It prints one line per model and exits with 1 if any failed.
"""

import argparse
import fnmatch
import json
import os
import struct
import sys
import tempfile
import traceback
import urllib.request
from pathlib import Path

import mlx.core as mx
from mlx_lm import utils

# The engine as the app runs it: mlx-lm with the app's changes. Importing the
# server script changes mlx-lm and leaves the command line to this script.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "resources" / "engine"))
import mlx_server  # noqa: E402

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
        # As the engine loads it: with the model's stop tokens, then the app's reply formats.
        tokenizer = utils.load_tokenizer(root, eos_token_ids=config.get("eos_token_id"))
        mlx_server._add_reply_format(tokenizer)
        prompt = tokenizer.apply_chat_template(
            [{"role": "user", "content": "Hello"}], add_generation_prompt=True, tokenize=False
        )
        images = takes_images(json.loads((root / "config.json").read_text()))
        if images != entry["capabilities"]["vision"]:
            raise ValueError(f"the list says vision is {entry['capabilities']['vision']}, the engine says {images}")
        replies = check_replies(tokenizer, thinks=entry["capabilities"]["thinking"])
        calls = check_tool_calls(tokenizer)
        tools = build.get("tools", True)
        if entry["capabilities"]["tools"] and tools != tokenizer.has_tool_calling:
            raise ValueError(f"the list says tools is {tools}, the engine says {tokenizer.has_tool_calling}")
        tensors = sum(len(t) for t in specs.values())
        reads = "text and images" if images else "text"
        return f"{tensors} tensors, prompt of {len(tokenizer.encode(prompt))} tokens, reads {reads}, {replies}, {calls}"


# --- replies ------------------------------------------------------------------

QUESTION = {"role": "user", "content": "What is two and two?"}
FOLLOW_UP = {"role": "user", "content": "Thank you."}
REASONING = "Two and two make four."
ANSWER = "The answer is four."
# Where chat templates look for a past reply's reasoning.
REASONING_FIELDS = ("reasoning_content", "thinking", "reasoning")


def engine_reads(tokenizer, prompt: list[int], reply: str):
    """What the engine makes of a reply after a prompt.

    These are mlx_lm.server's steps: the state its reply parser starts in, then
    each token through the detokenizer into the parser, until a stop token.
    Returns the parser's content and reasoning, and whether a stop token came.
    """
    from mlx_lm.generate import TextStateMachine

    state = "normal"
    if tokenizer.has_thinking and tokenizer.rfind_think_start(prompt) > tokenizer.rfind_think_end(prompt):
        state = "reasoning"
    state = tokenizer.response_initial_state or state
    reader = TextStateMachine.from_tokenizer(tokenizer).reader(state=state)
    detokenizer = tokenizer.detokenizer
    detokenizer.reset()
    read = TextStateMachine.Delta()
    stopped = False
    for token in tokenizer.encode(reply, add_special_tokens=False):
        if token in tokenizer.eos_token_ids:
            stopped = True
            break
        detokenizer.add_token(token)
        read += reader.feed(detokenizer.last_segment)
    detokenizer.finalize()
    read += reader.finish(detokenizer.last_segment)
    return read, stopped


def written_reply(tokenizer, kwargs: dict, reasoning: bool) -> tuple[list[int], str] | None:
    """A prompt and the reply the chat template writes after it, in the model's own format.

    A past reply, as the template writes it, minus the prompt for a new one,
    is the reply the model is trained to give. Templates that keep no past
    reasoning, or that write past replies differently, get one built from the
    tokenizer's thinking markers instead. None when neither is possible.
    """
    prompt_text = tokenizer.apply_chat_template([QUESTION], add_generation_prompt=True, tokenize=False, **kwargs)
    prompt = tokenizer.apply_chat_template([QUESTION], add_generation_prompt=True, tokenize=True, **kwargs)
    for field in REASONING_FIELDS if reasoning else (None,):
        message = {"role": "assistant", "content": ANSWER, **({field: REASONING} if field else {})}
        full = tokenizer.apply_chat_template([QUESTION, message], tokenize=False, **kwargs)
        if (not reasoning or REASONING in full) and full.startswith(prompt_text) and ANSWER in full:
            return prompt, full[len(prompt_text) :]
    if tokenizer.has_thinking and tokenizer.eos_token:
        opened = tokenizer.rfind_think_start(prompt) > tokenizer.rfind_think_end(prompt)
        thought = (
            ("" if opened else tokenizer.think_start) + (REASONING if reasoning else "") + tokenizer.think_end + "\n\n"
        )
        return prompt, (thought if reasoning or opened else "") + ANSWER + tokenizer.eos_token
    if not reasoning and tokenizer.eos_token:
        return prompt, ANSWER + tokenizer.eos_token
    return None


def reply_end(tokenizer, kwargs: dict) -> str:
    """What the template writes between a past reply and the next message's text.

    Some templates end no turn with a token of its own: the next one starts with
    a role token, such as GLM's <|user|>, which is what the model writes to stop.
    Their last reply ends with nothing, so the end is read off a following turn.
    """
    message = {"role": "assistant", "content": ANSWER}
    text = tokenizer.apply_chat_template([QUESTION, message, FOLLOW_UP], tokenize=False, **kwargs)
    start = text.find(ANSWER) + len(ANSWER)
    return text[start : text.find(FOLLOW_UP["content"], start)]


def check_replies(tokenizer, thinks: bool) -> str:
    """Checks that the engine reads the model's replies apart: reasoning, answer and their end.

    `thinks` is the list's `thinking` flag: a model listed as thinking must have
    reasoning the engine can read.
    """
    special = [token for token in tokenizer.all_special_tokens if len(token) > 1]
    template = tokenizer.chat_template if isinstance(tokenizer.chat_template, str) else ""
    cases = [("a reply with reasoning", {}, True), ("a reply", {}, False)]
    if "enable_thinking" in template:
        cases.append(("a reply with thinking off", {"enable_thinking": False}, False))
    checked = []
    for name, kwargs, reasoning in cases:
        written = written_reply(tokenizer, kwargs, reasoning)
        if written is None:
            continue  # the template keeps no reasoning and the model has no thinking markers
        prompt, reply = written
        read, stopped = engine_reads(tokenizer, prompt, reply)
        if not stopped and ANSWER in reply:
            reply = reply[: reply.rfind(ANSWER) + len(ANSWER)] + reply_end(tokenizer, kwargs)
            read, stopped = engine_reads(tokenizer, prompt, reply)
        leaked = [token for token in special if token in read.content or token in read.reasoning]
        if leaked:
            raise ValueError(f"{name}: special tokens {leaked} show up in it: {read.content!r}")
        if read.content.strip() != ANSWER:
            raise ValueError(f"{name}: the answer comes out as {read.content!r}, not {ANSWER!r}")
        if read.reasoning.strip() != (REASONING if reasoning else ""):
            raise ValueError(f"{name}: the reasoning comes out as {read.reasoning!r}")
        if not stopped:
            raise ValueError(f"{name}: it never reaches a stop token, so replies would not end ({reply[-40:]!r})")
        checked.append("reasoning" if reasoning else "answers")
    if "answers" not in checked:
        raise ValueError("no reply could be written to check")
    if thinks and "reasoning" not in checked:
        raise ValueError("the list says it thinks, but the engine reads no reasoning in its replies")
    return "reads reasoning and answers apart" if "reasoning" in checked else "reads answers"


TOOL = {
    "type": "function",
    "function": {
        "name": "write_file",
        "description": "Writes a file.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "Where to"},
                "lines": {"type": "array", "description": "What", "items": {"type": "string"}},
            },
            "required": ["path", "lines"],
        },
    },
}
ARGUMENTS = {"path": 'my "new" file.txt', "lines": ["{one}", "two's"]}


def check_tool_calls(tokenizer) -> str:
    """Checks that the engine reads a tool call as the chat template writes it."""
    if not tokenizer.has_tool_calling:
        return "reads no tool calls"
    call = {"id": "abcdefghi", "type": "function", "function": {"name": "write_file", "arguments": ARGUMENTS}}
    message = {"role": "assistant", "content": "", "tool_calls": [call]}
    prompt = tokenizer.apply_chat_template([QUESTION], add_generation_prompt=True, tokenize=False, tools=[TOOL])
    full = tokenizer.apply_chat_template([QUESTION, message], tokenize=False, tools=[TOOL])
    # A template may open a thinking block for a new reply and leave it out of a past one.
    reply = full[len(os.path.commonprefix([prompt, full])) :]
    if "write_file" not in reply:
        return "tool calls not checked, since the template writes none back"
    read, _ = engine_reads(tokenizer, tokenizer.encode(prompt), reply)
    calls = [tokenizer.tool_parser(text, [TOOL]) for text in read.tool_calls]
    calls = [call for parsed in calls for call in (parsed if isinstance(parsed, list) else [parsed])]
    if [(call["name"], call["arguments"]) for call in calls] != [("write_file", ARGUMENTS)]:
        raise ValueError(f"a tool call comes out as {calls!r} ({reply!r})")
    return "reads tool calls"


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
