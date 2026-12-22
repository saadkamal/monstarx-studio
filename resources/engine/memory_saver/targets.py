"""What a draft needs from the model it guesses for, by architecture.

A draft reads some of the model's hidden states, and uses its embeddings and
output head. When the model has checked a block of guesses, its cache goes back
to the last one that was right.
"""

from dataclasses import dataclass

import mlx.core as mx
import mlx.nn as nn
from mlx_lm.layers.recurrent import gated_delta_update
from mlx_lm.models.cache import ArraysCache, KVCache, RotatingKVCache

from .chat import cache_entries


class HiddenStates:
    """Notes what goes into some of a model's layers, and what comes out at the end.

    The layers are numbered in the order they run, and the number after the last
    one stands for the output of the whole.
    """

    def __init__(self, text_model, wanted):
        self.wanted = wanted
        self.visit, self.states = 0, []
        for kind in {type(layer) for layer in text_model.layers}:
            kind.__call__ = self.note_input(kind.__call__)
        type(text_model).__call__ = self.note_output(type(text_model).__call__)

    def note_input(self, call):
        def run(layer, x, *args, **kwargs):
            if self.visit in self.wanted:
                self.states.append(x)
            self.visit += 1
            return call(layer, x, *args, **kwargs)

        return run

    def note_output(self, call):
        def run(text_model, *args, **kwargs):
            self.visit, self.states = 0, []
            output = call(text_model, *args, **kwargs)
            if self.visit in self.wanted:
                self.states.append(output)
            return output

        return run


class Target:
    """A model whose cache only holds keys and values."""

    def __init__(self, model, layer_ids):
        args = getattr(model.args, "text", model.args)
        self.hidden_size, self.vocab_size = args.hidden_size, args.vocab_size
        first = model.layers[0]
        self.text_model = next(
            m for m in model.modules() if "layers" in m and m["layers"][0] is first
        )
        self.embeddings = next(
            getattr(self.text_model, name)
            for name in ("embed_tokens", "embeddings")
            if hasattr(self.text_model, name)
        )
        self.output = model.lm_head if "lm_head" in model else self.embeddings.as_linear
        self.watch(layer_ids)

    def watch(self, layer_ids):
        # Most drafts count the layers that their hidden states come out of.
        self.hidden = HiddenStates(self.text_model, {i + 1 for i in layer_ids})

    def embed(self, ids):
        return self.embeddings(ids)

    def head(self, h):
        return self.output(h)

    def take_hidden(self, _cache):
        states, self.hidden.states = self.hidden.states, []
        return states

    def begin(self, cache):
        """Get ready to go back in the block that the model reads next."""

    def finish(self, cache, count, width):
        """Go back to the first `count` of the `width` tokens in the block."""
        for entry in cache_entries(cache):
            if isinstance(entry, ArraysCache):
                self.restore(entry, count, width)
            elif count == width:
                continue
            elif isinstance(entry, KVCache):
                entry.trim(width - count)
            elif isinstance(entry, RotatingKVCache):
                # A block leaves its window in order, with the last token at the end.
                extra = width - count
                entry.keys = entry.keys[:, :, :-extra]
                entry.values = entry.values[:, :, :-extra]
                entry.offset -= extra
                entry._idx -= extra
            else:
                raise TypeError(f"Cannot go back in a {type(entry).__name__}")

    def restore(self, entry, count, width):
        raise TypeError(f"Cannot go back in the state of {type(self).__name__}")


class Gemma4(Target):
    def embed(self, ids):
        return self.embeddings(ids) * self.text_model.embed_scale


class Inkling2(Target):
    """Its short convolutions keep their last inputs in the cache."""

    def __init__(self, model, layer_ids):
        super().__init__(model, layer_ids)
        from mlx_lm.models.inkling2 import layers

        text = model.args.text
        self.vocabulary = text.unpadded_vocab_size
        self.keep = text.sconv_kernel_size - 1
        self.reading_guesses = False
        self.last_inputs = layers._conv_state
        layers._conv_state = self.conv_state

    def watch(self, layer_ids):
        # Its draft counts what goes in, as each layer in the loop runs three times.
        self.hidden = HiddenStates(self.text_model, set(layer_ids))

    def embed(self, ids):
        return self.text_model.embed(ids)

    def head(self, h):
        return self.output(h)[..., : self.vocabulary]

    def conv_state(self, window, lengths, n):
        # Until it is known how many guesses are right, keep all inputs.
        return window if self.reading_guesses else self.last_inputs(window, lengths, n)

    def begin(self, cache):
        self.reading_guesses = True

    def finish(self, cache, count, width):
        self.reading_guesses = False
        super().finish(cache, count, width)

    def restore(self, entry, count, width):
        for i, window in enumerate(entry.cache):
            entry[i] = mx.contiguous(window[:, count : count + self.keep])


class NotedInputs(nn.Module):
    """A layer that keeps what goes into it, in a list."""

    def __init__(self, layer, inputs):
        super().__init__()
        self.layer, self.note = layer, inputs.append

    def __call__(self, x):
        self.note(x)
        return self.layer(x)


class Qwen3_5(Target):
    """Its linear attention keeps a state, which every token changes.

    A state cannot be changed back. So this does the update again, from the
    state before the block, for the tokens that stay.
    """

    # Which inputs of the update have a row for each token.
    per_token = (0, 1, 2, 3, 4, 8)

    def __init__(self, model, layer_ids):
        super().__init__(model, layer_ids)
        from mlx_lm.models.qwen3_5 import layers

        self.reading_guesses = False
        self.windows, self.updates = [], []
        for layer in model.layers:
            for part in layer.children().values():
                if isinstance(part, nn.Module) and "conv1d" in part:
                    self.keep = part.conv_kernel_size - 1
                    part.conv1d = NotedInputs(part.conv1d, self.windows)
        self.run_update = layers.gated_delta_update
        layers.gated_delta_update = self.note_update

    def note_update(self, *inputs, **options):
        if self.reading_guesses:
            self.updates.append((inputs, options))
        return self.run_update(*inputs, **options)

    def take_hidden(self, cache):
        self.windows.clear()
        return super().take_hidden(cache)

    def begin(self, cache):
        self.reading_guesses = True

    def finish(self, cache, count, width):
        self.reading_guesses = False
        super().finish(cache, count, width)
        self.windows.clear()
        self.updates.clear()

    def restore(self, entry, count, width):
        window, (inputs, options) = self.windows.pop(0), self.updates.pop(0)
        if count == width:
            return
        entry[0] = mx.contiguous(window[:, count : count + self.keep])
        inputs = [
            x[:, :count] if i in self.per_token and x is not None else x
            for i, x in enumerate(inputs)
        ]
        entry[1] = self.run_update(*inputs, **options)[1]


@dataclass
class RecurrentTape:
    """What Qwen4's own layers note, to go back to a token of the block."""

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


class Qwen4(Target):
    """Runs on Memory Saver's own layers, which note what a draft needs."""

    def watch(self, layer_ids):
        # Qwen4 mixes the output streams at the next layer's attention input.
        self.taps = [i + 1 for i in layer_ids]

    def listen(self, cache):
        for i in self.taps:
            cache[i].draft_hidden = None

    def take_hidden(self, cache):
        states = [cache[i].draft_hidden for i in self.taps]
        self.listen(cache)
        return states

    def begin(self, cache):
        for layer in cache:
            if isinstance(layer, ArraysCache):
                layer.verification_tape = RecurrentTape()

    def finish(self, cache, count, width):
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
