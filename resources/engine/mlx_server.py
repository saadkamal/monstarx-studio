"""MonstarX Studio engine server: mlx_lm.server plus what the app needs.

Runs inside an engine's Python environment:

    python -I mlx_server.py --model DIR [--adapter-path DIR] [--model-id ID]
                            [--context-length N] [--watch-parent]
                            [any other mlx_lm.server flag]

On top of stock mlx_lm.server it:

  * serves one model. Every request gets --model with --adapter-path, whatever
    model name it sends. Stock mlx_lm.server applies the adapter only to
    requests for "default_model" and silently loads the plain base model for
    any other name, which is what chat apps usually send.
  * lists that model once in /v1/models, under --model-id.
  * enforces a context limit: --context-length, or "context_length" in a
    request body. It drops the oldest turns that don't fit and caps the reply
    so that prompt plus reply stay within the limit. With "keep_all_turns" in
    the request it drops nothing and refuses a conversation that doesn't fit.
  * enforces a thinking limit: --thinking-budget, or "thinking_budget" in a
    request body. Once the model has thought that many tokens, it is made to
    close its thinking and answer.
  * continues the final assistant message when a request sets
    "continue_last_message", so a reply cut off at its length limit can go on,
    images and all, without losing the space it goes on with.
  * reads Inkling 2's replies, whose thinking and answer arrive as separate
    messages, until the mlx-lm release that runs Inkling also reads them;
    Muse Glimmer's, which mlx-lm reads for Muse Spark but not for Glimmer; and
    gpt-oss's "harmony", which mlx-lm does not read yet. For Inkling 2 and
    gpt-oss that includes their tool calls.
  * tells a client that offers tools how far a tool call is, which mlx-lm sends
    only once it is complete, and sends a call it cannot read as text.
  * warms the model up as part of loading, so the first reply is not slow.
  * prints one-line JSON events for the app on stdout, prefixed "@@mxs ":
    starting, loading, loaded (with whether the model reads images),
    load_failed, request (token counts and speed), and memory (what the
    process takes, whenever that changes noticeably).
  * with --watch-parent, exits when the app goes away, so a crashed app never
    leaves a model holding memory.
"""

from __future__ import annotations

import argparse
import ctypes
import json
import logging
import os
import re
import socket
import sys
import threading
import time

import mlx.core as mx
import mlx_lm
import mlx_lm.server as S
from mlx_lm.tokenizer_utils import TokenizerWrapper

PREFIX = "@@mxs "
_emitting = threading.Lock()


def emit(event: str, **fields) -> None:
    # One write per line, under a lock: events come from more than one thread.
    line = PREFIX + json.dumps({"event": event, **fields}) + "\n"
    with _emitting:
        sys.stdout.write(line)
        sys.stdout.flush()


def _own_args():
    # No abbreviations: argparse would otherwise read "--model" as "--model-id".
    p = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    p.add_argument("--memory-saver-gb", type=int, choices=[5, 10, 15])
    p.add_argument("--memory-saver-cache")
    p.add_argument("--compact-memory", action="store_true")
    p.add_argument("--model-id", default=None)
    p.add_argument("--context-length", type=int, default=0)
    p.add_argument("--thinking-budget", type=int, default=0)
    p.add_argument("--watch-parent", action="store_true")
    own, rest = p.parse_known_args(sys.argv[1:])
    sys.argv = [sys.argv[0], *rest]
    return own


OWN = _own_args()
OWN.memory_saver_context = lambda: None  # How many tokens fit, once a model is loaded.


def _memory(name: str):
    fn = getattr(mx, name, None) or getattr(getattr(mx, "metal", None), name, None)
    try:
        return int(fn()) if fn else None
    except Exception:
        return None


def device_info() -> dict:
    for fn in (getattr(mx, "device_info", None), getattr(getattr(mx, "metal", None), "device_info", None)):
        if fn is None:
            continue
        try:
            return {k: v for k, v in fn().items() if isinstance(v, (int, float, str))}
        except Exception:
            pass
    return {}


# --- memory in use ------------------------------------------------------------


class _RusageInfo(ctypes.Structure):
    """`rusage_info_v0` from <sys/resource.h>."""

    _fields_ = [
        ("uuid", ctypes.c_uint8 * 16),
        ("user_time", ctypes.c_uint64),
        ("system_time", ctypes.c_uint64),
        ("pkg_idle_wkups", ctypes.c_uint64),
        ("interrupt_wkups", ctypes.c_uint64),
        ("pageins", ctypes.c_uint64),
        ("wired_size", ctypes.c_uint64),
        ("resident_size", ctypes.c_uint64),
        ("phys_footprint", ctypes.c_uint64),
        ("proc_start_abstime", ctypes.c_uint64),
        ("proc_exit_abstime", ctypes.c_uint64),
    ]


_RUSAGE_INFO_V0 = 0
_libproc = None


def _footprint() -> int | None:
    """The memory this process takes, as Activity Monitor counts it.

    MLX keeps a model in GPU buffers, which the resident size that `ps`
    reports leaves out: for a small model `ps` shows about half of what the
    process holds. The physical footprint counts them. Reading it takes
    under a microsecond. None where there is no libproc, off macOS.
    """
    global _libproc
    try:
        if _libproc is None:
            _libproc = ctypes.CDLL("/usr/lib/libproc.dylib")
        info = _RusageInfo()
        if _libproc.proc_pid_rusage(os.getpid(), _RUSAGE_INFO_V0, ctypes.byref(info)) != 0:
            return None
        return int(info.phys_footprint)
    except Exception:  # noqa: BLE001 - the app then shows no figure
        return None


# How often to look, and how much the memory must change before the app hears of it.
_MEMORY_CHECK_SECONDS = 3.0
_MEMORY_CHANGE_FRACTION = 0.01
_MEMORY_CHANGE_MIN_BYTES = 8 << 20


def _report_memory() -> None:
    """Reports the memory in use as it changes: it grows with long chats and
    shrinks when MLX hands back the buffers it keeps for reuse."""
    reported = None
    while True:
        now = _footprint()
        if now is not None and (
            reported is None
            or abs(now - reported) >= max(reported * _MEMORY_CHANGE_FRACTION, _MEMORY_CHANGE_MIN_BYTES)
        ):
            emit("memory", bytes=now)
            reported = now
        time.sleep(_MEMORY_CHECK_SECONDS)


# --- one model, whatever name a request sends ------------------------------

_orig_load = S.ModelProvider.load
_orig_real_load = S.ModelProvider._load


def _load_always_default(self, model_path, adapter_path=None, draft_model_path=None):
    return _orig_load(self, "default_model", None, "default_model")


def _warm_up(provider) -> int | None:
    """Generate one token, so the first reply does not pay the start-up cost.

    The first pass through a freshly loaded model is slow: the system has to
    pin tens of gigabytes for the GPU. Paying that here keeps it inside the
    loading bar instead of in front of the user's first message.

    Returns the memory each token of context costs, read from the cache this
    leaves behind, or None when that could not be measured.
    """
    try:
        from mlx_lm.generate import stream_generate
        from mlx_lm.models.cache import make_prompt_cache

        cache = make_prompt_cache(provider.model)
        prompt = provider.tokenizer.encode("Hello")
        for _ in stream_generate(provider.model, provider.tokenizer, prompt, max_tokens=1, prompt_cache=cache):
            pass
        return _cache_bytes_per_token(cache)
    except Exception:  # noqa: BLE001 - a failed warm-up only costs speed
        logging.exception("Warm-up failed; the first reply will be slower")
        return None


def _cache_bytes_per_token(cache) -> int | None:
    """What one more token of context adds to the cache.

    An attention layer keeps a key and a value for every token, in arrays whose
    third axis counts tokens. Layers with a fixed-size state, such as linear
    attention, add nothing per token, so only the growing arrays are counted.
    """
    total = 0
    pending = list(cache)
    while pending:
        entry = pending.pop()
        pending.extend(getattr(entry, "caches", ()))  # a layer with several caches
        keys, values = getattr(entry, "keys", None), getattr(entry, "values", None)
        if isinstance(keys, mx.array) and isinstance(values, mx.array) and keys.ndim == 4 and keys.shape[2] > 0:
            total += (keys.nbytes + values.nbytes) // keys.shape[2]
    return total or None


# --- reply formats mlx-lm does not read yet -----------------------------------

# Inkling 2 writes each part of a reply as a message with a header:
#
#   <|message_model|><|content_thinking|>…<|end_message|>
#   <|message_model|><|content_text|>…<|end_message|>
#
# mlx-lm pull request #2115 teaches mlx-lm to read this, but the model itself
# runs on #2086, which lacks it. Without it the headers and the thinking would
# arrive as the answer. These are #2115's rules, with a tool call shown as text,
# for a chat that offers no tools. An mlx-lm that knows a format for the model
# keeps its own.
_INKLING_REPLY_FORMAT = {
    "initial_state": "normal",
    "transitions": {
        "normal": [
            ("<|message_model|>", "header"),
            ("<|end_message|>", "normal"),
            ("<|content_model_end_sampling|>", "normal"),
        ],
        "header": [
            ("<|content_thinking|>", "reasoning"),
            ("<|content_text|>", "normal"),
            ("<|content_tool_error|>", "normal"),
            ("<|content_invoke_tool_text|>", "normal"),
            ("<|content_invoke_tool_json|>", "normal"),
        ],
        "reasoning": [("<|end_message|>", "normal")],
    },
}
# In a chat with tools, a call is a message of its own, also as in #2115:
#
#   <|message_model|>get_time<|content_invoke_tool_json|>{"name":"get_time","args":{…}}<|end_message|>
_INKLING_TOOL_FORMAT = {
    "initial_state": "normal",
    "transitions": {
        **_INKLING_REPLY_FORMAT["transitions"],
        "header": [
            ("<|content_thinking|>", "reasoning"),
            ("<|content_text|>", "normal"),
            ("<|content_tool_error|>", "normal"),
            ("<|content_invoke_tool_text|>", "normal"),
            ("<|content_invoke_tool_json|>", "tool"),
            ("<|end_message|>", "normal"),
        ],
    },
}
_INKLING_MARKERS = ("<|message_model|>", "<|content_thinking|>", "<|content_text|>", "<|end_message|>")

# Muse Glimmer writes as Muse Spark does: each message of a reply has a header
# naming who it is for, and "self" is its reasoning:
#
#   to=self<|message|>…<|eom|><|start|>assistant to=user<|message|>…<|eot|>
#
# mlx-lm reads this format for Muse Spark, whose model names it, but not for
# Glimmer, so the headers and the reasoning would arrive as the answer. Glimmer's
# chat template gives it away: it writes earlier reasoning back to "self".
# mlx-lm does know its tool calls, by the template.
_MUSE_MARKERS = ("to=self<|message|>", "<|eom|>")

# gpt-oss writes "harmony": each message of a reply names its channel, and
# "analysis" is its reasoning:
#
#   <|channel|>analysis<|message|>…<|end|><|start|>assistant<|channel|>final<|message|>…<|return|>
#
# mlx-lm reads no harmony yet, so the headers and the reasoning would arrive as
# the answer. A "commentary" message is a preamble for the user and is shown. A
# tool call, which names a recipient, stays in its header in a chat that offers
# no tools. The stop tokens <|return|> and <|call|> end the reply.
_HARMONY_REPLY_FORMAT = {
    "initial_state": "header",
    "transitions": {
        "header": [
            ("<|channel|>analysis<|message|>", "reasoning"),
            ("<|channel|>final<|message|>", "normal"),
            ("<|channel|>commentary<|message|>", "normal"),
        ],
        "reasoning": [("<|end|>", "header")],
        "normal": [("<|end|>", "header")],
    },
}
# In a chat with tools, a call names its function before or after the channel:
#
#   <|start|>assistant<|channel|>commentary to=functions.get_time <|constrain|>json<|message|>{…}<|call|>
#   <|start|>assistant to=functions.get_time<|channel|>commentary json<|message|>{…}<|call|>
#
# These are the rules of mlx-lm pull request #2049, except that any recipient
# starts a call. When the model calls something it was not offered, the client
# should hear of it rather than get an empty reply.
_HARMONY_TOOL_FORMAT = {
    "initial_state": "header",
    "transitions": {
        **_HARMONY_REPLY_FORMAT["transitions"],
        "header": [*_HARMONY_REPLY_FORMAT["transitions"]["header"], ("to=", "tool")],
        "tool": [("<|end|>", "header")],
    },
}
_HARMONY_MARKERS = ("<|start|>", "<|channel|>", "<|message|>", "<|end|>")


def _muse_reply_format():
    """mlx-lm's own rules for the Muse format, or None when it has none."""
    try:
        from mlx_lm.chat_templates.muse_spark import RESPONSE_FORMAT
    except ImportError:
        return None
    return RESPONSE_FORMAT


def _json_object(text: str) -> dict:
    # Not strict: models write line breaks inside a string as they are.
    value, _ = json.JSONDecoder(strict=False).raw_decode(text.strip())
    if not isinstance(value, dict):
        raise ValueError("not a JSON object")
    return value


def _inkling_call(text: str, tools=None) -> dict:
    """The name and arguments of an Inkling 2 tool call, as in mlx-lm pull request #2115."""
    call = _json_object(text)
    name, arguments = call.get("name"), call.get("args", call.get("arguments", {}))
    if not isinstance(name, str) or not name.strip():
        raise ValueError("no function name")
    if not isinstance(arguments, dict):
        raise ValueError("the arguments are not a JSON object")
    return {"name": name.strip(), "arguments": arguments}


def _harmony_call(text: str, tools=None) -> dict:
    """The name and arguments of a gpt-oss tool call, after mlx-lm pull request #2049.

    The channel and the type of the content stand between the two, in more than
    one order, and say nothing a client needs. After many calls the model
    sometimes writes dots or a question mark behind the name, or ends the call
    there. Without arguments, the function tells it what is missing, and it
    tries again.
    """
    header, _, arguments = text.partition("<|message|>")
    name = re.match(r"(?:functions\.)?([\w-]+(?:\.[\w-]+)*)", header)
    if name is None:
        raise ValueError("no function name")
    return {"name": name.group(1), "arguments": _json_object(arguments) if arguments.strip() else {}}


def _harmony_messages(messages: list) -> list:
    """The messages of a chat with tool calls, in the shape gpt-oss's template can write.

    The template refuses a call with both analysis and `content`: it writes
    either one as the analysis. mlx-lm pull request #2049 leaves the content out
    then; here it joins the analysis.
    The template also writes only the first call of a message, and gives every
    result the name of the last call, so each call becomes a message of its own
    with its result after it.
    """
    ready, rest = [], list(messages)
    while rest:
        message = rest.pop(0)
        if message.get("role") != "assistant":
            ready.append(message)
            continue
        message = dict(message)
        calls = message.pop("tool_calls", None)
        if not calls:
            ready.append(message)
            continue
        # A client sends the analysis back under one of these names, which transformers knows too.
        names = [name for name in ("reasoning_content", "thinking", "reasoning") if message.get(name)]
        if names and message.get("content"):
            message.update({name: f"{message[name]}\n\n{message['content']}" for name in names}, content="")
        results = []
        while rest and rest[0].get("role") == "tool":
            results.append(rest.pop(0))
        for call in calls:
            ready.append({**message, "tool_calls": [call]})
            message = {"role": "assistant", "content": ""}
            result = next((r for r in results if r.get("tool_call_id") == call.get("id")), None)
            if result is not None:
                results.remove(result)
                ready.append(result)
        ready += results
    return ready


_MUSE_ARGUMENT = re.compile(
    r'<atem:invoke name="(?P<tool>[^"]+)"'
    r'|(?P<start><atem:parameter name="(?P<name>[^"]+)"[^>]*>)(?P<value>.*?)(?P<end></atem:parameter>)',
    re.DOTALL,
)


def _muse_call(text: str, tools=None):
    """Muse's tool calls, with text arguments kept as they are.

    mlx-lm's parser reads each argument as JSON if it can, whatever the tool
    asks for. A file with the text `7319` or `{"a": 1}` would arrive as a
    number or an object. Text in quotes comes out of that parser as it went in.

    The template's example is a call of `tool.function`, so the model sometimes
    writes `write_file.write_file` for a plain `write_file`.
    """
    from mlx_lm.tool_parsers.muse_spark import parse_tool_call

    functions = {tool["function"]["name"]: tool["function"] for tool in tools or [] if "function" in tool}
    properties = {}

    def offered(name):
        last = name.rpartition(".")[2]
        return last if name not in functions and last in functions else name

    def quote(match):
        nonlocal properties
        if match["tool"]:
            properties = (functions.get(offered(match["tool"]), {}).get("parameters") or {}).get("properties") or {}
        elif (properties.get(match["name"]) or {}).get("type") == "string":
            return match["start"] + json.dumps(match["value"]) + match["end"]
        return match[0]

    calls = parse_tool_call(_MUSE_ARGUMENT.sub(quote, text), tools)
    calls = calls if isinstance(calls, list) else [calls]
    return [{**call, "name": offered(call["name"])} for call in calls]


def _add_tool_calls(tokenizer, reply_format, start, end, parser, messages=None) -> None:
    """Lets a tokenizer read tool calls, and keeps its present rules for chats without tools."""
    from mlx_lm.generate import TextStateMachine

    tokenizer._without_tools = TextStateMachine.from_tokenizer(tokenizer)
    tokenizer._response_format = reply_format
    tokenizer._tool_call_start, tokenizer._tool_call_end = start, end
    tokenizer._tool_parser = parser
    tokenizer._messages_with_tools = messages


def _add_reply_format(tokenizer) -> None:
    """Gives Inkling 2, Muse Glimmer and gpt-oss tokenizers the reply formats mlx-lm does not ship for them."""
    if not hasattr(tokenizer, "response_transitions") or tokenizer.response_transitions:
        return  # this mlx-lm reads no reply formats, or already has one for the model
    try:
        vocab = tokenizer.get_vocab()
    except Exception:  # noqa: BLE001 - without a vocabulary there is nothing to recognise
        return
    if all(marker in vocab for marker in _INKLING_MARKERS):
        tokenizer._response_format = _INKLING_REPLY_FORMAT
        if not tokenizer.has_tool_calling:
            _add_tool_calls(
                tokenizer, _INKLING_TOOL_FORMAT, "<|content_invoke_tool_json|>", "<|end_message|>", _inkling_call
            )
        return
    template = getattr(tokenizer, "chat_template", None)
    if not isinstance(template, str):
        return
    if all(marker in template for marker in _MUSE_MARKERS):
        tokenizer._response_format = _muse_reply_format() or {}
        if tokenizer.has_tool_calling:
            tokenizer._tool_parser = _muse_call
    elif all(marker in vocab for marker in _HARMONY_MARKERS) and "<|channel|>" in template:
        tokenizer._response_format = _HARMONY_REPLY_FORMAT
        if not tokenizer.has_tool_calling and "<|call|>" in vocab:
            _add_tool_calls(tokenizer, _HARMONY_TOOL_FORMAT, "to=", "<|call|>", _harmony_call, _harmony_messages)
            # A model without a generation_config.json would go on after a call.
            tokenizer.eos_token_ids = {*tokenizer.eos_token_ids, vocab["<|call|>"]}


# --- tool calls ----------------------------------------------------------------

_orig_apply_chat_template = TokenizerWrapper.apply_chat_template


def _apply_chat_template(self, messages, *args, **kwargs):
    prepare = getattr(self, "_messages_with_tools", None)
    if prepare and any("tool_calls" in message for message in messages):
        messages = prepare(messages)
    return _orig_apply_chat_template(self, messages, *args, **kwargs)


# How often a client hears that a tool call is still being written, in seconds.
_TOOL_CALL_NEWS = 2.0


class _ToolCalls:
    """Reads a reply that may call tools: mlx-lm's own reader, with two additions.

    mlx-lm sends a call once it is complete, and that can take minutes, for a
    file say. Until then this sends comments, `: tool-call <tokens so far>`, so
    that a client neither gives up nor seems stuck.

    mlx-lm drops a call that it cannot read, and the client would get an empty
    reply. This sends it as text, and also a call that the length limit cut off,
    which some parsers would take for a complete one.
    """

    def __init__(self, ctx, request):
        self.machine, self.parse, self.tools = ctx.text_sm, ctx.tool_parser, request.tools
        self.comment = getattr(request, "comment", None)
        self.cut_off = False
        self.has_content = False
        self.tokens, self.next_news = 0, 0.0

    def reader(self, *, state):
        self.inner = self.machine.reader(state=state)
        return self

    def feed(self, text):
        return self.check(self.inner.feed(text))

    def finish(self, text=""):
        # A call that is still open after the last text has no end marker. That
        # is as it should be when a stop token ended it.
        delta = self.feed(text)
        return delta + self.check(self.inner.finish(), self.cut_off)

    def check(self, delta, cut_off=False):
        calls, content = [], delta.content
        for text in delta.tool_calls:
            try:
                if cut_off:
                    raise ValueError("the reply ended inside it")
                calls.append(self.parse(text, self.tools))
            except Exception as e:  # noqa: BLE001 - parsers raise all kinds of errors for broken text
                logging.warning(f"Sent a tool call that could not be read as text ({type(e).__name__}: {e})")
                # Markers such as <|message|> would have a meaning when the client sends this back.
                text = re.sub(r"(\s*<\|\w+\|>\s*)+", " ", text).strip()
                content += f"\n\n{text}" if content or self.has_content else text
        self.has_content = self.has_content or bool(content)
        return type(delta)(content=content, reasoning=delta.reasoning, tool_calls=tuple(calls))

    def report(self):
        """Called after every token, once the client has what it brought."""
        if getattr(self.inner, "_state", None) != "tool":
            self.tokens, self.next_news = 0, 0.0
            return
        self.tokens += 1
        if self.comment and time.monotonic() >= self.next_news:
            self.comment(f"tool-call {self.tokens}")
            self.next_news = time.monotonic() + _TOOL_CALL_NEWS


def _read_tool_calls(tokenizer, ctx, request):
    """Sets how the reply to a request is read. Returns the reader when it may call tools."""
    if not request.tools:
        ctx.text_sm = getattr(tokenizer, "_without_tools", None) or ctx.text_sm
        return None
    if ctx.tool_parser is None:
        return None
    calls = _ToolCalls(ctx, request)
    # The calls it passes on are parsed.
    ctx.text_sm, ctx.tool_parser = calls, lambda call, tools: call
    return calls


def _config(model_path) -> dict:
    with open(os.path.join(model_path, "config.json"), encoding="utf-8") as file:
        return json.load(file)


def _load_with_events(self, model_path, adapter_path=None, draft_model_path=None):
    emit("loading", model=model_path, adapter=adapter_path)
    t0 = time.perf_counter()
    context_bytes_per_token = None
    try:
        if OWN.memory_saver_gb:
            # -I excludes the script directory. Only import Studio's own resources.
            from pathlib import Path
            sys.dont_write_bytecode = True  # The installed app is signed and read-only.
            sys.path.insert(0, str(Path(__file__).resolve().parent))
            config = _config(model_path)
            if config.get("model_type") in ("qwen4_exp", "qwen4_moe"):
                # It has a runtime of its own, for its large lookup tables.
                from memory_saver.runtime import load
                paging = load(
                    self,
                    model_path,
                    OWN.memory_saver_gb,
                    OWN.memory_saver_cache,
                    emit,
                )
            else:
                from memory_saver import experts
                paging = experts.load(
                    self,
                    lambda: _orig_real_load(self, model_path, adapter_path, draft_model_path),
                    OWN.memory_saver_gb,
                    _cache_bytes_per_token,
                    config,
                    OWN.memory_saver_cache,
                    emit,
                )
                context_bytes_per_token = paging.token_bytes
            OWN.memory_saver_context = paging.context_limit
            result = None
        else:
            if OWN.compact_memory:
                # Limit unused Metal buffers retained for reuse. Active weights
                # and the current request's KV cache are outside this limit.
                mx.set_cache_limit(32 * 1024 * 1024)
            result = _orig_real_load(self, model_path, adapter_path, draft_model_path)
    except BaseException as e:  # noqa: BLE001 - report every failure to the app
        logging.exception("The model could not be loaded")
        emit("load_failed", error=f"{type(e).__name__}: {e}")
        # This server exists for one model; without it there is nothing to serve.
        os._exit(1)
    _add_reply_format(self.tokenizer)
    if not OWN.memory_saver_gb:
        context_bytes_per_token = _warm_up(self)
    emit(
        "loaded",
        seconds=round(time.perf_counter() - t0, 2),
        context_bytes_per_token=context_bytes_per_token,
        # mlx-lm gives a model an image processor when its code and its weights read images.
        images=getattr(self, "processor", None) is not None,
        active_memory=_memory("get_active_memory"),
        peak_memory=_memory("get_peak_memory"),
    )
    threading.Thread(target=_report_memory, name="memory", daemon=True).start()
    return result


def _models(self):
    provider = self.response_generator.model_provider
    cli = provider.cli_args
    model_id = OWN.model_id or os.path.basename(os.path.normpath(cli.model or "model"))
    body = json.dumps(
        {
            "object": "list",
            "data": [
                {
                    "id": model_id,
                    "object": "model",
                    "created": self.created,
                    "owned_by": "monstarx-studio",
                    "capabilities": {
                        "vision": getattr(provider, "processor", None) is not None,
                        "memory_saver_gb": OWN.memory_saver_gb,
                    },
                }
            ],
        }
    ).encode()
    self._set_completion_headers(200)
    self.end_headers()
    self.wfile.write(body)
    self.wfile.flush()


# --- context limit ----------------------------------------------------------

_orig_tokenize = S.ResponseGenerator._tokenize
_orig_chat_request = S.APIHandler.handle_chat_completions
_FIXED_ROLES = ("system", "developer")
# A shorter limit than this, in tokens, would cut most replies off.
_LEAST_REPLY = 256


def _oldest_droppable(messages) -> int | None:
    """Index of the oldest message that may go: not a system message, not the last one."""
    for i, m in enumerate(messages[:-1]):
        if m.get("role") not in _FIXED_ROLES:
            return i
    return None


def _chat_request_with_limit(self):
    request = _orig_chat_request(self)
    if OWN.memory_saver_gb and self.response_generator.model_provider.processor is None and any(
        isinstance(m.get("content"), list) and any(p.get("type") == "image_url" for p in m["content"] if isinstance(p, dict))
        for m in request.messages
    ):
        raise ValueError("Images require vision weights and Memory Saver set to Off, Smaller batches, or at least 10 GB.")
    limit = self.body.get("context_length")
    if isinstance(limit, int) and not isinstance(limit, bool) and limit > 0:
        request.context_length = limit
    # "continue_last_message": keep writing the final assistant message instead
    # of starting a new turn, so a reply cut off at the length limit can go on.
    if self.body.get("continue_last_message") is True:
        request.continue_last_message = True
    # "keep_all_turns": refuse a conversation that does not fit instead of
    # dropping its oldest turns. An agent's first message is its task, and it
    # shortens a long conversation in a better way itself.
    if self.body.get("keep_all_turns") is True:
        request.keep_all_turns = True
    # "thinking_budget": the most tokens the model may think before it answers;
    # 0 means no limit. Without it, the --thinking-budget default applies.
    budget = self.body.get("thinking_budget")
    if isinstance(budget, int) and not isinstance(budget, bool) and budget >= 0:
        request.thinking_budget = budget
    return request


class _ContinuingTokenizer:
    """A tokenizer whose chat template continues the final message.

    The template renders that message and leaves it open, rather than closing
    it and adding a new turn, so the model carries straight on from where it
    stopped. `add_generation_prompt` and `continue_final_message` are mutually
    exclusive; the stock tokenizing path asks for a generation prompt, so it is
    given this tokenizer instead, and everything else, images included, works
    as it does for a new reply.
    """

    def __init__(self, tokenizer):
        self._tokenizer = tokenizer

    def __getattr__(self, name):
        return getattr(self._tokenizer, name)

    def apply_chat_template(self, messages, **kwargs):
        kwargs["add_generation_prompt"] = False
        kwargs["continue_final_message"] = True
        return self._tokenizer.apply_chat_template(messages, **kwargs)


# A detokenizer drops the space a reply starts with, so " Hello" reads "Hello".
# A continued reply does not start anything: dropping its first space would
# join "or" and " graphic" into "orgraphic". The engine tokenizes each request
# and then makes its detokenizer, one request at a time on one thread, so a
# flag set while a continuation is tokenized reaches the detokenizer made for it.
_keep_next_space = threading.local()
_orig_detokenizer = TokenizerWrapper.detokenizer


def _detokenizer(self):
    detokenizer = _orig_detokenizer.fget(self)
    if getattr(_keep_next_space, "value", False):
        _keep_next_space.value = False
        # Each request gets a copy; never change the one they are copied from.
        if detokenizer is not getattr(self, "_detokenizer", None):
            if hasattr(detokenizer, "trim_space"):  # SentencePiece
                detokenizer.trim_space = False
            if hasattr(detokenizer, "_maybe_trim_space"):  # byte-level BPE
                detokenizer._maybe_trim_space = lambda text: text
    return detokenizer


def _continued_state(tokenizer, prompt, state):
    """The state a continued reply starts in, for a reply format with headers.

    A new reply starts in a header, whose text is dropped, but a continued one
    goes on inside its final message: the answer, or the reasoning when the
    limit stopped it there. Reading that message's header tells which.
    """
    if state != "header":
        return state
    try:
        from mlx_lm.generate import TextStateMachine
    except ImportError:
        return "normal"
    text = tokenizer.decode(prompt[-4096:])  # enough to hold the final message's header
    anchor = "<|start|>assistant"
    start = text.rfind(anchor)
    if start < 0:
        return "normal"
    reader = TextStateMachine.from_tokenizer(tokenizer).reader(state="header")
    reader.feed(text[start + len(anchor) :])
    inside = getattr(reader, "_state", None)
    return inside if inside in ("normal", "reasoning") else "normal"


def _tokenize_within_limit(self, tokenizer, request, args):
    continuing = bool(getattr(request, "continue_last_message", False))

    def tokenize():
        return _orig_tokenize(self, _ContinuingTokenizer(tokenizer) if continuing else tokenizer, request, args)

    out = tokenize()
    limit = getattr(request, "context_length", None) or OWN.context_length
    saver_limit = OWN.memory_saver_context()
    saver_limits = saver_limit is not None and (limit <= 0 or saver_limit < limit)
    if saver_limits:
        limit = saver_limit
    elif limit <= 0:
        return out
    if getattr(request, "keep_all_turns", False):
        needed = len(out[0]) + min(args.max_tokens, _LEAST_REPLY)
        if needed > limit:
            raise ValueError(
                f"This conversation needs {needed:,} tokens but the context limit is {limit:,}. "
                + (
                    "Memory Saver has no room for more. Shorten its context or select more memory."
                    if saver_limits
                    else "Start a new chat, shorten the message or raise the context limit."
                )
            )
        args.max_tokens = min(args.max_tokens, limit - len(out[0]))
        return out
    # Keep room for a useful reply: the requested length, or a quarter of the window.
    room = min(args.max_tokens, max(_LEAST_REPLY, limit // 4))
    dropped = 0
    if request.request_type == "chat":
        while len(out[0]) + room > limit:
            i = _oldest_droppable(request.messages)
            if i is None:
                break
            msgs = list(request.messages)
            del msgs[i]
            dropped += 1
            # Drop the rest of that turn too, so the chat still starts with a user message.
            while i < len(msgs) - 1 and msgs[i].get("role") not in ("user", *_FIXED_ROLES):
                del msgs[i]
                dropped += 1
            request.messages = msgs
            out = tokenize()
    n = len(out[0])
    if n >= limit and saver_limits:
        from memory_saver.experts import TOO_LONG
        raise ValueError(TOO_LONG)
    if n >= limit:
        raise ValueError(
            f"This conversation needs {n:,} tokens but the context limit is {limit:,}. "
            "Start a new chat, shorten the message or raise the context limit."
        )
    args.max_tokens = min(args.max_tokens, limit - n)
    if dropped:
        logging.info(f"Context limit {limit:,}: left out {dropped} earlier message(s) to fit")
    return out


_orig_handle_completion = S.APIHandler.handle_completion


def _completion_that_reports(self, request, stop_words):
    def comment(text):
        self.wfile.write(f": {text}\n\n".encode())
        self.wfile.flush()

    if self.stream:
        request.comment = comment
    try:
        _orig_handle_completion(self, request, stop_words)
    except MemoryError as e:
        # The reply had begun, and mlx-lm would end it without a word.
        error = json.dumps({"error": {"message": str(e)}})
        if self.stream:
            self.wfile.write(f"data: {error}\n\n".encode())
        else:
            self._headers_buffer = []  # Not sent yet, since the reply is sent whole.
            self._set_completion_headers(507)
            self.end_headers()
            self.wfile.write(error.encode())


# --- thinking limit ---------------------------------------------------------

# Written for the model when its thinking budget runs out, just before the
# end-of-thinking marker. Qwen documents this kind of hand-over for its own
# thinking budgets: a model cut off mid-thought without one often goes on
# thinking inside its answer. The wording matters. A note about "limited time"
# read like a programming contest to Qwen4, which then answered a maths
# question with code; this plain one kept it on the question even when cut
# after 128 tokens.
_THINKING_LIMIT_NOTE = "\n\nI've reached my thinking limit, so I'll stop here and answer the question now.\n"

# A model whose chat template does not open a thinking block starts its reply
# with the marker if it thinks at all. Watching longer than this would cost
# every reply a sync per token for nothing.
_THINK_START_WINDOW = 16


def _only(token, logits):
    """Logits that leave `token` as the only possible choice."""
    allowed = mx.arange(logits.shape[-1]) == token
    return mx.where(allowed, logits, -mx.inf)


class _ThinkingLimit:
    """A logits processor that ends the model's thinking at a token budget.

    Generation calls it once per new token with the tokens so far, the first
    time before any token has been generated. While the model thinks it counts
    tokens; when the budget is nearly spent it forces a short hand-over note
    and the end-of-thinking marker, so that the whole thinking block, note
    included, stays within the budget. The model then answers as usual.
    """

    def __init__(self, budget: int, tokenizer, starts_thinking: bool):
        self._start = tuple(tokenizer.think_start_tokens or ())
        self._end = tuple(tokenizer.think_end_tokens)
        note = tokenizer.encode(_THINKING_LIMIT_NOTE, add_special_tokens=False)
        self._forced = (*note, *self._end)
        self._force_from = max(budget - len(self._forced), 0)
        self._thinking = starts_thinking
        self._spent = 0
        self._recent: list[int] = []
        self._calls = 0
        self._next_forced: int | None = None
        self._done = False

    def __call__(self, tokens, logits):
        call = self._calls
        self._calls += 1
        if self._done:
            return logits
        if call > 0:
            # The last token in `tokens` is the one generated after the previous call.
            self._observe(int(tokens[-1].item()))
            if self._done:
                return logits
        if not self._thinking:
            if call >= _THINK_START_WINDOW:
                self._done = True
            return logits
        if self._next_forced is None and self._spent >= self._force_from:
            self._next_forced = 0
        if self._next_forced is not None and self._next_forced < len(self._forced):
            token = self._forced[self._next_forced]
            self._next_forced += 1
            return _only(token, logits)
        return logits

    def _observe(self, token: int) -> None:
        self._recent = [*self._recent, token][-max(len(self._start), len(self._end), 1) :]
        if self._thinking:
            if tuple(self._recent[-len(self._end) :]) == self._end:
                # A reply thinks once; after that, stay out of the way.
                self._thinking = False
                self._done = True
            else:
                self._spent += 1
        elif self._start and tuple(self._recent[-len(self._start) :]) == self._start:
            self._thinking = True


def _thinking_budget(request) -> int:
    budget = getattr(request, "thinking_budget", None)
    return OWN.thinking_budget if budget is None else budget


def _tokenize_for_request(self, tokenizer, request, args):
    _keep_next_space.value = False
    out = _tokenize_within_limit(self, tokenizer, request, args)
    _keep_next_space.value = bool(getattr(request, "continue_last_message", False))
    if _keep_next_space.value and len(out) > 3:
        out = (*out[:3], _continued_state(tokenizer, out[0], out[3]), *out[4:])
    budget = _thinking_budget(request)
    if request.request_type == "chat" and budget > 0 and tokenizer.has_thinking:
        # The prompt ends inside an open thinking block when the template opens it.
        args.thinking_limit = _ThinkingLimit(budget, tokenizer, starts_thinking=out[3] == "reasoning")
    return out


_orig_make_logits_processors = S._make_logits_processors


def _logits_processors_with_limit(args):
    processors = _orig_make_logits_processors(args)
    limit = getattr(args, "thinking_limit", None)
    return [*processors, limit] if limit is not None else processors


# --- speed ------------------------------------------------------------------

_orig_generate = S.ResponseGenerator.generate


def _generate_with_stats(self, request, *args, **kwargs):
    t0 = time.perf_counter()
    ctx, response = _orig_generate(self, request, *args, **kwargs)
    calls = _read_tool_calls(self.model_provider.tokenizer, ctx, request)

    def counted():
        n, t_first, t_last = 0, None, None
        try:
            for gen in response:
                t_last = time.perf_counter()
                if t_first is None:
                    t_first = t_last
                n += 1
                if calls:
                    calls.cut_off = gen.finish_reason == "length"
                yield gen
                if calls:
                    calls.report()
        finally:
            if n:
                prompt = len(getattr(ctx, "prompt", None) or [])
                cached = getattr(ctx, "prompt_cache_count", 0) or 0
                ttft = t_first - t0
                emit(
                    "request",
                    prompt_tokens=prompt,
                    cached_tokens=cached,
                    generated_tokens=n,
                    ttft=round(ttft, 3),
                    prompt_tps=round(max(prompt - cached, 0) / ttft, 1) if ttft > 0 else None,
                    gen_tps=round((n - 1) / (t_last - t_first), 1) if t_last > t_first else None,
                )

    return ctx, counted()


# --- lifetime ---------------------------------------------------------------


def _watch_parent() -> None:
    parent = os.getppid()

    def stdin_closed():
        try:
            while sys.stdin.buffer.read(65536):
                pass
        except Exception:
            pass
        os._exit(0)

    def parent_gone():
        while True:
            time.sleep(1.0)
            if os.getppid() != parent:
                os._exit(0)

    threading.Thread(target=stdin_closed, daemon=True).start()
    threading.Thread(target=parent_gone, daemon=True).start()


def _port_free(host: str, port: int) -> bool:
    """Whether the HTTP server will be able to bind the port.

    The check binds the way the server does, with SO_REUSEADDR. Without it, a
    port still counts as taken for a while after a previous engine closed it,
    and loading a model right after unloading one would fail.
    """
    try:
        infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM, flags=socket.AI_PASSIVE)
        family, _, _, _, addr = infos[0]
        with socket.socket(family, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            s.bind(addr)
        return True
    except OSError:
        return False


def _server_args():
    """The mlx_lm.server arguments this script needs to see for itself."""
    p = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    p.add_argument("--model", default=None)
    p.add_argument("--host", default="127.0.0.1")
    p.add_argument("--port", type=int, default=8080)
    known, _ = p.parse_known_args(sys.argv[1:])
    return known


# --- prompt cache: always leave a token to decode from -----------------------

import mlx_lm.models.cache as _cache_mod

_orig_fetch_nearest = _cache_mod.LRUPromptCache.fetch_nearest_cache


def _fetch_leaving_one_token(self, model, tokens):
    """Never report the whole prompt as cached.

    An exact cache hit returns no remaining tokens, which leaves the generator
    with nothing to decode from and crashes it with "empty prompt". This
    happens when a reply is continued: its tokens match what was just
    generated. Keep the last token so there is always something to process.
    """
    cache, rest = _orig_fetch_nearest(self, model, tokens)
    if tokens and not rest:
        if _cache_mod.can_trim_prompt_cache(cache):
            _cache_mod.trim_prompt_cache(cache, 1)
            return cache, list(tokens[-1:])
        # A cache that cannot be trimmed, such as Qwen4's linear attention, has
        # to be rebuilt, so reprocess the whole prompt from an empty cache.
        return None, list(tokens)
    return cache, rest


S.ModelProvider.load = _load_always_default
S.ModelProvider._load = _load_with_events
S.APIHandler.handle_models_request = _models
S.APIHandler.handle_chat_completions = _chat_request_with_limit
S.APIHandler.handle_completion = _completion_that_reports
S.ResponseGenerator._tokenize = _tokenize_for_request
S._make_logits_processors = _logits_processors_with_limit
S.ResponseGenerator.generate = _generate_with_stats
TokenizerWrapper.detokenizer = property(_detokenizer)
TokenizerWrapper.apply_chat_template = _apply_chat_template
_cache_mod.LRUPromptCache.fetch_nearest_cache = _fetch_leaving_one_token

if __name__ == "__main__":
    server = _server_args()
    emit(
        "starting",
        pid=os.getpid(),
        python=sys.version.split()[0],
        mlx=getattr(mx, "__version__", None),
        mlx_lm=getattr(mlx_lm, "__version__", None),
        device=device_info(),
    )
    if OWN.watch_parent:
        _watch_parent()
    # mlx_lm.server starts loading the model before it binds the port, so a
    # busy port would leave a process loading weights with no server.
    if not server.model:
        emit("load_failed", error="No model folder was given (--model).")
        os._exit(2)
    if not _port_free(server.host, server.port):
        emit("port_in_use", host=server.host, port=server.port)
        os._exit(2)
    try:
        S.main()
    except BaseException as e:  # noqa: BLE001
        if not isinstance(e, KeyboardInterrupt):
            logging.exception("Engine server stopped")
        # The generation thread is not a daemon; leave without waiting for it.
        os._exit(0 if isinstance(e, KeyboardInterrupt) else 1)
