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
    so that prompt plus reply stay within the limit.
  * warms the model up as part of loading, so the first reply is not slow.
  * prints one-line JSON events for the app on stdout, prefixed "@@mxs ":
    starting, loading, loaded, load_failed, request (token counts and speed).
  * with --watch-parent, exits when the app goes away, so a crashed app never
    leaves a model holding memory.
"""

from __future__ import annotations

import argparse
import json
import logging
import os
import socket
import sys
import threading
import time

import mlx.core as mx
import mlx_lm
import mlx_lm.server as S

PREFIX = "@@mxs "


def emit(event: str, **fields) -> None:
    print(PREFIX + json.dumps({"event": event, **fields}), flush=True)


def _own_args():
    # No abbreviations: argparse would otherwise read "--model" as "--model-id".
    p = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    p.add_argument("--model-id", default=None)
    p.add_argument("--context-length", type=int, default=0)
    p.add_argument("--watch-parent", action="store_true")
    own, rest = p.parse_known_args(sys.argv[1:])
    sys.argv = [sys.argv[0], *rest]
    return own


OWN = _own_args()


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


def _load_with_events(self, model_path, adapter_path=None, draft_model_path=None):
    emit("loading", model=model_path, adapter=adapter_path)
    t0 = time.perf_counter()
    try:
        result = _orig_real_load(self, model_path, adapter_path, draft_model_path)
    except BaseException as e:  # noqa: BLE001 - report every failure to the app
        logging.exception("The model could not be loaded")
        emit("load_failed", error=f"{type(e).__name__}: {e}")
        # This server exists for one model; without it there is nothing to serve.
        os._exit(1)
    context_bytes_per_token = _warm_up(self)
    emit(
        "loaded",
        seconds=round(time.perf_counter() - t0, 2),
        context_bytes_per_token=context_bytes_per_token,
        active_memory=_memory("get_active_memory"),
        peak_memory=_memory("get_peak_memory"),
    )
    return result


def _models(self):
    cli = self.response_generator.model_provider.cli_args
    model_id = OWN.model_id or os.path.basename(os.path.normpath(cli.model or "model"))
    body = json.dumps(
        {
            "object": "list",
            "data": [{"id": model_id, "object": "model", "created": self.created, "owned_by": "monstarx-studio"}],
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


def _oldest_droppable(messages) -> int | None:
    """Index of the oldest message that may go: not a system message, not the last one."""
    for i, m in enumerate(messages[:-1]):
        if m.get("role") not in _FIXED_ROLES:
            return i
    return None


def _chat_request_with_limit(self):
    request = _orig_chat_request(self)
    limit = self.body.get("context_length")
    if isinstance(limit, int) and not isinstance(limit, bool) and limit > 0:
        request.context_length = limit
    return request


def _tokenize_within_limit(self, tokenizer, request, args):
    out = _orig_tokenize(self, tokenizer, request, args)
    limit = getattr(request, "context_length", None) or OWN.context_length
    if limit <= 0:
        return out
    # Keep room for a useful reply: the requested length, or a quarter of the window.
    room = min(args.max_tokens, max(256, limit // 4))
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
            out = _orig_tokenize(self, tokenizer, request, args)
    n = len(out[0])
    if n >= limit:
        raise ValueError(
            f"This conversation needs {n:,} tokens but the context limit is {limit:,}. "
            "Start a new chat, shorten the message or raise the context limit."
        )
    args.max_tokens = min(args.max_tokens, limit - n)
    if dropped:
        logging.info(f"Context limit {limit:,}: left out {dropped} earlier message(s) to fit")
    return out


# --- speed ------------------------------------------------------------------

_orig_generate = S.ResponseGenerator.generate


def _generate_with_stats(self, *args, **kwargs):
    t0 = time.perf_counter()
    ctx, response = _orig_generate(self, *args, **kwargs)

    def counted():
        n, t_first, t_last = 0, None, None
        try:
            for gen in response:
                t_last = time.perf_counter()
                if t_first is None:
                    t_first = t_last
                n += 1
                yield gen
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


S.ModelProvider.load = _load_always_default
S.ModelProvider._load = _load_with_events
S.APIHandler.handle_models_request = _models
S.APIHandler.handle_chat_completions = _chat_request_with_limit
S.ResponseGenerator._tokenize = _tokenize_within_limit
S.ResponseGenerator.generate = _generate_with_stats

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
