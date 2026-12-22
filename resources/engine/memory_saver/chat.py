"""Carry a conversation's cache over to its next message."""

import math

import mlx.core as mx
from mlx.utils import tree_map
from mlx_lm.models.cache import CacheList, KVCache, LRUPromptCache

# A prompt ends with the start of a reply: a header and often a thinking marker.
# The next prompt can write these few tokens differently.
REPLY_START = 16


def cache_entries(cache):
    for entry in cache:
        if isinstance(entry, CacheList):
            yield from cache_entries(entry.caches)
        else:
            yield entry


class ContextMemory:
    """What a chat's cache takes, by the length of the chat.

    A layer keeps a key and a value for every token, in arrays whose third axis
    counts tokens, up to the size of its window if it has one. Other layers,
    such as linear attention, keep a state of a fixed size.
    """

    def __init__(self, cache, step=0):
        self.layers = []
        for entry in cache_entries(cache):
            arrays = [getattr(entry, name, None) for name in ("keys", "values")]
            if all(isinstance(a, mx.array) and a.ndim == 4 and a.shape[2] for a in arrays):
                # A window holds a whole step more while a prompt is read.
                window = getattr(entry, "max_size", None)
                most = window + step if window else math.inf
                self.layers.append((sum(a.nbytes // a.shape[2] for a in arrays), most))

    def bytes(self, tokens):
        return sum(each * min(tokens, most) for each, most in self.layers)


def same_value(value):
    """An array of its own with the same contents, since caches write into theirs."""
    return mx.array(value) if isinstance(value, mx.array) else value


def only_plain(cache):
    return all(isinstance(entry, KVCache) for entry in cache_entries(cache))


class Mark:
    """What a conversation's cache held at an earlier token.

    A plain key-value cache can be cut back to any token. Others, such as the
    state of linear attention, only go back to what was noted at the time. A
    draft that reads along goes back with them.
    """

    def __init__(self, cache, position, draft=None):
        self.position, self.draft = position, draft
        if draft is not None:
            self.draft_kv, self.draft_position = list(draft.kv), draft.position
        self.notes = [
            (entry, entry.offset if isinstance(entry, KVCache) else tree_map(same_value, entry.state))
            for entry in cache_entries(cache)
        ]

    def go_back(self):
        for entry, note in self.notes:
            if isinstance(entry, KVCache):
                entry.trim(entry.offset - note)
            else:
                entry.state = note
        if self.draft is not None:
            self.draft.kv, self.draft.position = self.draft_kv, self.draft_position


class LastChat:
    """The last conversation's cache, so that its next message carries on from it.

    It takes the place of mlx-lm's store of caches, which would hold copies of
    several conversations in the memory that the experts need.
    """

    def __init__(self):
        self.draft = None  # Reads along with the chat, if there is one.
        self.tokens, self.cache, self.mark = [], None, None
        self.start = 0  # How much of the current prompt was in the cache.
        # How many tokens the cache holds after the last one that was sent. A
        # draft can take it further than that, and leaves out the last token.
        self.ahead = 0

    def fetch(self, _model, tokens):
        kept, cache, mark = self.tokens, self.cache, self.mark
        self.tokens, self.cache, self.mark = [], None, None
        self.start = self.reuse(kept, cache, mark, tokens)
        if self.start:
            return cache, tokens[self.start :]
        if self.draft is not None:
            self.draft.reset()
        return None, tokens

    def reuse(self, kept, cache, mark, tokens):
        """Cut the cache back to where the new prompt differs, and return how much is left."""
        if cache is None:
            return 0
        kept = kept[: len(kept) + min(self.ahead, 0)]
        # A token has to be left to process.
        same = min(len(kept), len(tokens) - 1)
        same = next((i for i in range(same) if kept[i] != tokens[i]), same)
        if same == len(kept) and self.ahead <= 0:
            return same
        if only_plain(cache) and self.draft is None:
            for entry in cache_entries(cache):
                entry.trim(len(kept) - same)
            return same
        if mark is None or mark.position > same:
            return 0
        mark.go_back()
        return mark.position

    def insert(self, _model, tokens, cache, **_):
        self.tokens, self.cache = list(tokens), cache

    def install(self):
        LRUPromptCache.fetch_nearest_cache = self.fetch
        LRUPromptCache.insert_cache = self.insert
