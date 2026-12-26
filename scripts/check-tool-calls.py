"""Checks that the engine reads and writes tool calls, without a model.

mlx-lm reads the tool calls of most models. resources/engine/mlx_server.py adds
those of Inkling 2 and gpt-oss, keeps text in Muse's calls as text, and changes
three things for every model: a call that cannot be read arrives as text, a
client hears how far a long call is, and a request can ask to keep all turns.

Each check gives the server a reply as a model would write it, in pieces of
different lengths, and reads what a client gets over HTTP. Only the model is
left out. Run it with the Python of each engine:

    python -I scripts/check-tool-calls.py

It prints one line per check and exits with 1 if any failed.
"""

import importlib
import io
import json
import logging
import sys
import traceback
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "resources" / "engine"))
sys.argv = sys.argv[:1]
import mlx_server  # noqa: E402
from mlx_lm import server  # noqa: E402
from mlx_lm.generate import TextStateMachine  # noqa: E402

logging.disable(logging.WARNING)  # Broken calls are logged, and there are many here.

TOOLS = [{"type": "function", "function": {"name": "write_file", "parameters": {"type": "object", "properties": {}}}}]
# What makes calls hard to read: quotes, braces, line breaks and markers inside strings.
NESTED = {
    "path": 'notes/"my" file.json',
    "content": 'def f():\n\treturn {"a": [1, 2], "b": "}"}  # \\ <|x|> to=functions.no',
    "options": {"tags": ["a", {"b": None}], "deep": {"er": True, "n": 1.5}},
}


class Tokenizer:
    """The part of a tokenizer that reading replies needs: its markers and settings."""

    has_thinking = False
    structural_markers = ()

    def __init__(self, markers, template=""):
        self.vocab = {marker: i for i, marker in enumerate(markers)}
        self.chat_template = template
        self.eos_token_ids = set()
        self._response_format, self._tool_parser = {}, None
        self._tool_call_start = self._tool_call_end = None

    def get_vocab(self):
        return self.vocab

    has_tool_calling = property(lambda self: self._tool_call_start is not None)
    tool_call_start = property(lambda self: self._tool_call_start)
    tool_call_end = property(lambda self: self._tool_call_end)
    tool_parser = property(lambda self: self._tool_parser)
    response_transitions = property(lambda self: self._response_format.get("transitions", {}))
    response_initial_state = property(lambda self: self._response_format.get("initial_state"))


def inkling():
    tokenizer = Tokenizer([*mlx_server._INKLING_MARKERS, "<|content_invoke_tool_json|>"])
    mlx_server._add_reply_format(tokenizer)
    return tokenizer


def harmony():
    tokenizer = Tokenizer([*mlx_server._HARMONY_MARKERS, "<|call|>"], "<|channel|>")
    mlx_server._add_reply_format(tokenizer)
    return tokenizer


def known(name, template=""):
    """A model whose tool calls mlx-lm reads by itself, with the parser of this name."""
    parser = importlib.import_module(f"mlx_lm.tool_parsers.{name}")
    tokenizer = Tokenizer([], template)
    tokenizer._tool_call_start, tokenizer._tool_call_end = parser.tool_call_start, parser.tool_call_end
    tokenizer._tool_parser = parser.parse_tool_call
    return tokenizer


def answer(tokenizer, text, *, tools=TOOLS, end="stop", step=4, stream=True, clock=None):
    """What a client gets for a reply: content, reasoning, calls, finish reason and comments."""
    pieces = [text[i : i + step] for i in range(0, len(text), step)]

    def generate(self, request, args, progress_callback=None):
        ctx = server.GenerationContext(
            has_tool_calling=tokenizer.has_tool_calling,
            has_thinking=False,
            tool_parser=tokenizer.tool_parser,
            text_sm=TextStateMachine.from_tokenizer(tokenizer),
            initial_state=tokenizer.response_initial_state or "normal",
            prompt=[1, 2, 3],
        )

        def replies():
            for i, piece in enumerate(pieces):
                if clock:
                    clock.now += clock.step
                yield server.Response(piece, i, None, end if i == len(pieces) - 1 else None, ())

        return ctx, replies()

    generator = SimpleNamespace(model_provider=SimpleNamespace(tokenizer=tokenizer))
    generator.generate = lambda *a, **k: mlx_server._generate_with_stats(generator, *a, **k)
    handler = server.APIHandler.__new__(server.APIHandler)
    settings = (
        "requested_model requested_draft_model adapter temperature top_p top_k min_p xtc_probability xtc_threshold "
        "logit_bias repetition_penalty repetition_context_size presence_penalty presence_context_size "
        "frequency_penalty frequency_context_size num_draft_tokens seed chat_template_kwargs stream_options"
    )
    vars(handler).update(dict.fromkeys(settings.split()))
    handler.stream, handler.max_tokens, handler.logprobs, handler.top_logprobs = stream, 100, False, 0
    handler.request_id, handler.system_fingerprint, handler.created = "id", "print", 0
    handler.object_type = "chat.completion.chunk" if stream else "chat.completion"
    handler.response_generator, handler.wfile = generator, io.BytesIO()
    for name in ("_set_stream_headers", "_set_completion_headers", "send_header", "end_headers"):
        setattr(handler, name, lambda *_: None)

    real, mlx_server._orig_generate = mlx_server._orig_generate, generate
    try:
        request = server.CompletionRequest("chat", "", [{"role": "user", "content": "Go"}], tools, None)
        handler.handle_completion(request, [])
    finally:
        mlx_server._orig_generate = real
    out = SimpleNamespace(content="", reasoning="", calls=[], finish=None, comments=[], order=[])
    lines = handler.wfile.getvalue().decode()
    if not stream:
        choice = json.loads(lines)["choices"][0]
        messages, out.finish = [choice["message"]], choice["finish_reason"]
    else:
        messages = []
        for line in filter(None, lines.split("\n\n")):
            if line.startswith(": "):
                out.comments.append(line[2:])
                out.order.append("comment")
            elif line != "data: [DONE]":
                choice = json.loads(line.removeprefix("data: "))["choices"][0]
                messages.append(choice["delta"])
                out.finish = choice["finish_reason"] or out.finish
                out.order.append("calls" if choice["delta"].get("tool_calls") else "text")
    for message in messages:
        out.content += message.get("content") or ""
        out.reasoning += message.get("reasoning") or ""
        for call in message.get("tool_calls") or []:
            if stream:
                same(call["index"], len(out.calls), "the index of a call")
            assert call["type"] == "function" and call["id"]
            out.calls.append((call["function"]["name"], json.loads(call["function"]["arguments"])))
    return out


def same(found, expected, what):
    if found != expected:
        raise AssertionError(f"{what}: {found!r} instead of {expected!r}")


# --- the replies of each model -------------------------------------------------


def inkling_call(name, arguments):
    call = json.dumps({"name": name, "args": arguments})
    return f"<|message_model|>{name}<|content_invoke_tool_json|>{call}<|end_message|>"


INKLING_THOUGHT = "<|message_model|><|content_thinking|>I need two files.<|end_message|>"


def every_way(tokenizer, text, **kwargs):
    """The reply in pieces of several lengths, streamed and whole. All must read the same."""
    first = None
    for step in (1, 3, 7, len(text)):
        for stream in (True, False):
            out = answer(tokenizer, text, step=step, stream=stream, **kwargs)
            read = (out.content, out.reasoning, out.calls, out.finish)
            first = first or read
            same(read, first, f"pieces of {step} characters")
    return out


def check_inkling_calls():
    text = (
        INKLING_THOUGHT
        + "<|message_model|><|content_text|>On it.<|end_message|>"
        + inkling_call("write_file", NESTED)
        + inkling_call("list_files", {})
    )
    out = every_way(inkling(), text)
    same(out.calls, [("write_file", NESTED), ("list_files", {})], "calls")
    same((out.content, out.reasoning, out.finish), ("On it.", "I need two files.", "tool_calls"), "the rest")
    # Models write line breaks inside a string as they are, which strict JSON does not allow.
    text = inkling_call("write_file", {"content": "one"}).replace("one", "one\n\ttwo")
    same(every_way(inkling(), text).calls, [("write_file", {"content": "one\n\ttwo"})], "a line break")


def check_inkling_broken():
    for call in ('{"name":"write_file","args":{"path":', "write it", '["a"]', '{"args":{}}', '{"name":"f","args":[1]}'):
        text = f"<|message_model|>f<|content_invoke_tool_json|>{call}<|end_message|>"
        out = every_way(inkling(), INKLING_THOUGHT + text)
        same((out.content, out.calls, out.finish), (call, [], "stop"), "a broken call")
    out = every_way(inkling(), inkling_call("a", {"x": 1}) + text)
    same((out.content, out.calls, out.finish), (call, [("a", {"x": 1})], "tool_calls"), "a good call and a broken one")


def check_inkling_cut_off():
    text = INKLING_THOUGHT + inkling_call("write_file", NESTED)
    text = text[: text.index("deep")]
    out = every_way(inkling(), text, end="length")
    same((out.calls, out.finish), ([], "length"), "a call cut off")
    assert out.content.startswith('{"name": "write_file"'), out.content


def check_inkling_chat():
    text = INKLING_THOUGHT + "<|message_model|><|content_text|>Hello.<|end_message|><|content_model_end_sampling|>"
    for tools in (None, TOOLS):
        out = every_way(inkling(), text, tools=tools)
        same((out.content, out.reasoning, out.calls, out.finish), ("Hello.", "I need two files.", [], "stop"), "a chat")
    # As before tool calls were read: shown as text.
    out = every_way(inkling(), inkling_call("a", {}), tools=None)
    same((out.content, out.calls), ('{"name": "a", "args": {}}', []), "a call in a chat without tools")


HARMONY_THOUGHT = "<|channel|>analysis<|message|>Write to=functions.x next.<|end|><|start|>assistant"


def check_harmony_calls():
    arguments = json.dumps(NESTED)
    for header in (
        "<|channel|>commentary to=functions.write_file <|constrain|>json<|message|>",
        "<|channel|>commentary to=functions.write_file<|constrain|>json<|message|>",
        " to=functions.write_file<|channel|>commentary json<|message|>",
        " to=functions.write_file<|channel|>commentary <|constrain|>json<|message|>",
        "<|channel|>analysis to=functions.write_file code<|message|>",
        "<|channel|>commentary to=write_file<|message|>",
        # The model wrote these too, after many calls.
        " to=functions.write_file...<|channel|>commentary json<|message|>",
        " to=functions.write_file?<|constrain|>json<|message|>",
        "<|channel|>commentary to=functions.write_file<|channel|>commentary<|constrain|>json<|message|>",
    ):
        # <|call|> ends the reply and does not show up in its text.
        out = every_way(harmony(), HARMONY_THOUGHT + header + arguments)
        same(out.calls, [("write_file", NESTED)], header)
        same((out.content, out.reasoning), ("", "Write to=functions.x next."), "the rest")
        same(out.finish, "tool_calls", "finish reason")
    for header in (" to=functions.write_file...", "<|channel|>commentary to=functions.write_file json<|message|>"):
        out = every_way(harmony(), HARMONY_THOUGHT + header)
        same((out.content, out.calls, out.finish), ("", [("write_file", {})], "tool_calls"), "a call without arguments")
    out = every_way(
        harmony(),
        "<|channel|>commentary<|message|>I will look.<|end|><|start|>assistant"
        "<|channel|>commentary to=functions.my-tools.list_files <|constrain|>json<|message|>{}<|call|>"
        "<|start|>assistant<|channel|>commentary to=functions.b json<|message|>{\"x\": 1}",
    )
    same((out.content, out.calls), ("I will look.", [("my-tools.list_files", {}), ("b", {"x": 1})]), "two calls")


def check_harmony_broken():
    head = "<|channel|>commentary to=functions.write_file <|constrain|>json<|message|>"
    for call in ('{"path":', "print(1)", "[1]"):
        out = every_way(harmony(), HARMONY_THOUGHT + head + call)
        same((out.content, out.calls), (f"functions.write_file json {call}", []), "a broken call")
        same(out.finish, "stop", "finish reason")


def check_harmony_cut_off():
    head = "<|channel|>commentary to=functions.write_file <|constrain|>json<|message|>"
    out = every_way(harmony(), HARMONY_THOUGHT + head + json.dumps(NESTED)[:60], end="length")
    same((out.calls, out.finish), ([], "length"), "a call cut off")
    assert out.content.startswith('functions.write_file json {"path"'), out.content


def check_harmony_chat():
    text = HARMONY_THOUGHT + "<|channel|>final<|message|>Set to=functions.x there."
    for tools in (None, TOOLS):
        out = every_way(harmony(), text, tools=tools)
        same((out.content, out.reasoning), ("Set to=functions.x there.", "Write to=functions.x next."), "a chat")
        same((out.calls, out.finish), ([], "stop"), "a chat")
    out = every_way(harmony(), HARMONY_THOUGHT + "<|channel|>commentary to=functions.x json<|message|>{}", tools=None)
    same((out.content, out.calls, out.finish), ("", [], "stop"), "a call in a chat without tools")
    assert harmony().vocab["<|call|>"] in harmony().eos_token_ids, "a call does not end the reply"


def check_harmony_history():
    def call(name, id):
        return {"id": id, "type": "function", "function": {"name": name, "arguments": {}}}

    def result(id):
        return {"role": "tool", "tool_call_id": id, "content": id}

    user, final = {"role": "user", "content": "Go"}, {"role": "assistant", "content": "Done"}
    messages = [
        user,
        {
            "role": "assistant",
            "content": "On it.",
            "reasoning": "Hm.",
            "tool_calls": [call("a", "1"), call("b", "2")],
        },
        result("2"),
        result("1"),
        {**final, "tool_calls": []},
        user,
    ]
    before = json.dumps(messages)
    ready = mlx_server._harmony_messages(messages)
    same(json.dumps(messages), before, "the client's messages")
    same([m["role"] for m in ready], ["user", "assistant", "tool", "assistant", "tool", "assistant", "user"], "roles")
    same([m["tool_calls"][0]["id"] for m in ready if m.get("tool_calls")], ["1", "2"], "calls")
    same([m["tool_call_id"] for m in ready if m["role"] == "tool"], ["1", "2"], "results")
    same((ready[1]["reasoning"], ready[1]["content"]), ("Hm.\n\nOn it.", ""), "the analysis")
    same((ready[3].get("reasoning"), ready[3]["content"]), (None, ""), "the second call's analysis")
    same(ready[5], final, "an answer without calls")


def check_muse_calls():
    tokenizer = known("muse_spark", "".join(mlx_server._MUSE_MARKERS))
    mlx_server._add_reply_format(tokenizer)
    string, number = {"type": "string"}, {"type": "integer"}
    function = {"name": "write_file", "parameters": {"properties": {"path": string, "content": string, "mode": number}}}
    head = "to=self<|message|>Two files.<|eom|><|start|>assistant to=write_file<|message|>"
    contents = ("7319", '{"a": [1, "b"]}\n', "true", ' say "hi" & <b>\n\tgo\\n\n')
    text = head + "<|eom|><|start|>assistant to=write_file<|message|>".join(
        '<atem:function_calls>\n<atem:invoke name="write_file">\n<atem:parameter name="path">a.txt</atem:parameter>\n'
        f'<atem:parameter name="content">{content}</atem:parameter>\n<atem:parameter name="mode">3</atem:parameter>\n'
        '<atem:parameter name="new">[1]</atem:parameter>\n</atem:invoke>\n</atem:function_calls>'
        for content in contents
    )
    out = every_way(tokenizer, text, tools=[{"type": "function", "function": function}])
    calls = [("write_file", {"path": "a.txt", "content": content, "mode": 3, "new": [1]}) for content in contents]
    same((out.calls, out.reasoning, out.content), (calls, "Two files.", ""), "calls")
    text = text.replace('name="write_file"', 'name="write_file.write_file"')
    same(every_way(tokenizer, text, tools=[{"type": "function", "function": function}]).calls, calls, "names")


def check_other_models():
    call = "<tool_call>\n<function=write_file>\n<parameter=path>\na.txt\n</parameter>\n</function>\n</tool_call>"
    xml = known("qwen3_coder")
    out = every_way(xml, "On it.\n" + call + "\n" + call)
    same((out.calls, out.finish), ([("write_file", {"path": "a.txt"})] * 2, "tool_calls"), "calls")
    out = every_way(xml, "On it. <tool_call>\nwrite a.txt\n</tool_call>")
    same((out.content, out.calls, out.finish), ("On it. \n\nwrite a.txt", [], "stop"), "a broken call")
    # Muse's parser takes a call without its end, and leaves out what it was in the middle of.
    call = '<atem:function_calls>\n<atem:invoke name="write_file">\n<atem:parameter name="path">a.txt</atem:parameter>\n'
    same(every_way(known("muse_spark"), call).calls, [("write_file", {"path": "a.txt"})], "a call without its end")
    out = every_way(known("muse_spark"), call + '<atem:parameter name="content">Half a f', end="length")
    same((out.calls, out.finish), ([], "length"), "a call cut off")
    assert out.content.endswith("Half a f"), out.content


def check_step_aside():
    """An mlx-lm that knows a format by itself keeps its own."""
    tokenizer = Tokenizer([*mlx_server._INKLING_MARKERS])
    tokenizer._response_format = own = {"initial_state": "normal", "transitions": {"normal": []}}
    mlx_server._add_reply_format(tokenizer)
    assert tokenizer._response_format is own and not tokenizer.has_tool_calling


def check_comments():
    class Clock:
        now, step = 1000.0, 0.5
        monotonic = lambda self: self.now  # noqa: E731
        perf_counter = lambda self: self.now  # noqa: E731

    text = INKLING_THOUGHT + inkling_call("write_file", {"content": "x" * 200})
    clock = Clock()
    real, mlx_server.time = mlx_server.time, clock
    try:
        out = answer(inkling(), text, step=10, clock=clock)
        silent = answer(inkling(), text, step=10, clock=clock, tools=None)
    finally:
        mlx_server.time = real
    counts = [int(comment.removeprefix("tool-call ")) for comment in out.comments]
    # Half a second a token: one comment at once, then one every two seconds.
    same(counts, list(range(1, 4 * len(counts), 4)), "tokens so far")
    assert len(counts) >= 5, counts
    assert out.order.index("comment") < out.order.index("calls"), out.order
    same(silent.comments, [], "comments in a chat without tools")


def check_keep_all_turns():
    def fit(count, limit, keep, max_tokens=1000):
        """Tokenizes a chat of `count` turns of 100 tokens."""
        turns = [{"role": "user", "content": str(i)} for i in range(count)]
        request = SimpleNamespace(request_type="chat", messages=turns, context_length=limit)
        if keep:
            request.keep_all_turns = True
        args = SimpleNamespace(max_tokens=max_tokens)
        prompt = mlx_server._tokenize_within_limit(None, None, request, args)[0]
        return len(prompt) // 100, args.max_tokens

    def error(*args):
        try:
            return fit(*args)
        except ValueError as e:
            return str(e)

    real, mlx_server._orig_tokenize = (
        mlx_server._orig_tokenize,
        lambda self, tokenizer, request, args: ([0] * 100 * len(request.messages), None),
    )
    try:
        same(fit(5, 2000, True), (5, 1000), "a chat that fits")
        same(fit(5, 2000, False), (5, 1000), "a chat that fits")
        same(fit(15, 2000, True), (15, 500), "a chat with room for a short reply")
        same(fit(15, 2000, False), (15, 500), "a chat that has always kept these turns")
        same(fit(30, 2000, False), (15, 500), "a chat that loses turns")
        advice = "Start a new chat, shorten the message or raise the context limit."
        for turns, needs in ((30, "3,256"), (18, "2,056")):
            same(
                error(turns, 2000, True),
                f"This conversation needs {needs} tokens but the context limit is 2,000. {advice}",
                "the refusal",
            )
        real_limit, mlx_server.OWN.memory_saver_context = mlx_server.OWN.memory_saver_context, lambda: 1500
        try:
            same(
                error(30, 2000, True),
                "This conversation needs 3,256 tokens but the context limit is 1,500. "
                "Memory Saver has no room for more. Shorten its context or select more memory.",
                "Memory Saver's refusal",
            )
        finally:
            mlx_server.OWN.memory_saver_context = real_limit
    finally:
        mlx_server._orig_tokenize = real


def main() -> int:
    failed = 0
    checks = [(name, check) for name, check in globals().items() if name.startswith("check_")]
    # The server prints an event for each reply.
    mlx_server.emit = lambda *_, **__: None
    for name, check in checks:
        title = name.removeprefix("check_").replace("_", " ")
        try:
            check()
            print(f"ok    {title}")
        except Exception as error:  # noqa: BLE001 - run every check, then fail
            failed += 1
            # The first step is the call above, the second the line in the check.
            line = traceback.extract_tb(error.__traceback__)[:2][-1].lineno
            print(f"FAIL  {title}: {type(error).__name__}: {error} (line {line})")
    print(f"{len(checks) - failed} of {len(checks)} checks passed.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
