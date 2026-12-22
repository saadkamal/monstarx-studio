"""Reply with the help of a draft: it guesses ahead, and the model checks the guesses.

The model reads the experts for several tokens at once, and waits for the SSD as
often as for one. Every token is still the model's own choice, from its own
probabilities. A wrong guess only costs time.
"""

import mlx.core as mx

# The most tokens that go through the layers without a stop. That is quicker for
# a reply and its drafts. For more, the layers' working memory would add up.
FEW_TOKENS = 8


class Guesses:
    def __init__(self, draft, chat, stop_ids):
        self.draft, self.target, self.stop_ids = draft, draft.target, stop_ids
        self.chat = chat
        chat.draft = draft
        self.guessing = True

    def read(self, cache, count):
        """Show the draft what the model made of the last tokens."""
        self.draft.append(self.target.take_hidden(cache), count)

    def block(self, token, most):
        if most == 1 or not self.guessing:
            return mx.array([[token]])
        return self.draft.propose(token, min(FEW_TOKENS, most))

    def reply(self, model, cache, choose, token, most, ready=None):
        """Yield the tokens after `token`, up to `most` of them, with their scores.

        `choose` picks a token from one row of scores. Without it, that is always
        the best one. `ready` runs before each block, with the tokens so far.
        """
        produced = 0
        while token not in self.stop_ids and (most < 0 or produced < most):
            if ready:
                ready(produced)
            left = self.draft.max_width if most < 0 else most - produced
            block = self.block(token, min(left, self.draft.max_width))
            ids = block[0].tolist()
            self.chat.ahead = 1  # Until the block is done.
            self.target.begin(cache)
            logits = model(block, cache=cache)[0]
            if choose is None:
                best = mx.argmax(logits, axis=-1).tolist()
            chosen = []
            for i, guess in enumerate([*ids[1:], None]):
                if choose is None:
                    token, scores = best[i], logits[i] - mx.logsumexp(logits[i])
                else:
                    token, scores = choose(logits[i : i + 1])
                chosen.append((token, scores))
                if token in self.stop_ids or token != guess:
                    break
            self.target.finish(cache, len(chosen), len(ids))
            self.read(cache, len(chosen))
            produced += len(chosen)
            for i, result in enumerate(chosen, start=2):
                # The model has yet to read the last one.
                self.chat.ahead = len(chosen) - i
                yield result
