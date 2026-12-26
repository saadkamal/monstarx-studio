"""Checks that Memory Saver counts its memory right when the space for experts changes.

The experts get what the rest of the process leaves of the memory target, and
that is worked out from what macOS counts for the process. So memory that the
experts give back has to be free at once. When it was not, macOS compressed it
later and counted it again, the experts had to give up more and more, and a short
chat was refused at random as too long for the target.

This builds expert layers with random weights, about 1 GB of them, and changes
their space the way chats and other programs do. After each step it checks that:

  * nothing is left in the memory that was given back,
  * the rest of the process still seems to take what it did, and
  * every expert is still read right.

It then has macOS report that memory runs short again and again, which must not
end in a refusal. It downloads nothing and takes seconds. Run it on a Mac, with
the Python of each engine:

    python -I scripts/check-expert-memory.py

It exits with 1 if anything was wrong.
"""

import ctypes
import math
import mmap
import sys
import tempfile
from pathlib import Path

import mlx.core as mx
import mlx.nn as nn
import numpy as np
from mlx.utils import tree_flatten
from mlx_lm.layers.moe import SwitchGLU

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "resources" / "engine"))
from memory_saver import experts  # noqa: E402
from memory_saver.system import MIB, ProcessUsage  # noqa: E402

LAYERS, EXPERTS, WIDTH, HIDDEN, CHOSEN = 6, 96, 1024, 256, 8
# What the count of the rest of the process may be off by. The GPU driver's own memory comes and goes.
NOISE = 100 * MIB
# From sys/mman.h, what mincore says of a page: it was changed, or it is compressed or swapped out.
IN_USE = 0x4 | 0x20


class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.gate = nn.Linear(WIDTH, EXPERTS, bias=False)
        self.switch_mlp = SwitchGLU(WIDTH, HIDDEN, EXPERTS)


class Model(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = [Block() for _ in range(LAYERS)]


def use(layers, wait=True):
    """Send tokens to every expert of every layer, and return what comes out."""
    ids = mx.arange(EXPERTS).reshape(-1, 1, 1, CHOSEN)
    x = mx.random.normal((len(ids), 1, 1, WIDTH), key=mx.random.key(1)).astype(mx.float16)
    outputs = [layer(x[i], ids[i]) for layer in layers for i in range(len(ids))]
    if wait:
        mx.eval(outputs)
        mx.synchronize()
    else:
        mx.async_eval(outputs)
    return outputs


def left_behind(cache):
    """The share of the memory after the last slot that macOS has to keep."""
    pages = left = 0
    for part, memory in zip(cache.layers[0].parts, cache.memory):
        start = math.ceil(cache.slots * part.bytes / mmap.PAGESIZE) * mmap.PAGESIZE
        count = math.ceil((len(memory) - start) / mmap.PAGESIZE)
        if count < 1:
            continue
        found = (ctypes.c_ubyte * count)()
        address = np.frombuffer(memory, np.uint8).ctypes.data + start
        if ctypes.CDLL(None).mincore(ctypes.c_void_p(address), ctypes.c_size_t(len(memory) - start), found):
            raise OSError("Could not look at the experts' memory")
        pages, left = pages + count, left + np.count_nonzero(np.frombuffer(found, np.uint8) & IN_USE)
    return left / max(pages, 1)


def check(folder):
    model = Model()
    model.set_dtype(mx.float16)
    mx.save_safetensors(f"{folder}/model.safetensors", dict(tree_flatten(model.parameters())))
    with experts.Checkpoint() as checkpoint:
        model.load_weights(list(mx.load(f"{folder}/model.safetensors").items()))
    expected = [np.array(output) for output in use([block.switch_mlp for block in model.layers])]

    layers = []
    for block in model.layers:
        block.switch_mlp = experts.ExpertLayer(block.switch_mlp, checkpoint, (block, "gate"))
        layers.append(block.switch_mlp)
    del checkpoint  # It holds the weights that were read for the expected outputs.
    mx.clear_cache()
    pressure = 1
    experts.memory_pressure = lambda: pressure
    memory = experts.ExpertMemory(layers, 5)
    memory.limit = 64 * 10**9  # At first there is room for all of them.
    everything = memory.expert_bytes
    problems = []

    def step(name, wait=True):
        cache, rest = memory.caches[0], memory.others()
        print(
            f"{name:42} {cache.slots * layers[0].bytes / MIB:5.0f} MB of experts, {cache.bytes() / MIB:5.0f} MB filled, "
            f"the rest seems to take {rest / MIB:5.0f} MB, {left_behind(cache):4.0%} left behind"
        )
        if abs(rest - usual) > NOISE:
            problems.append(f"{name}: the rest of the process seems to take {rest / MIB:.0f} MB, not {usual / MIB:.0f} MB")
        if left_behind(cache) > 0.01:
            problems.append(f"{name}: {left_behind(cache):.0%} of the memory given back is still in use")

    def read(name):
        if not all(np.array_equal(np.array(a), b) for a, b in zip(use(layers), expected, strict=True)):
            problems.append(f"{name}: an expert was not read right")

    memory.allocate(0)
    use(layers)
    usual = memory.others()
    step("All experts")
    read("All experts")
    cache = memory.caches[0]
    for share in (0.5, 0.25, 0.75, 0.3, 1, 0.1, 0.6):
        slots = int(share * cache.layers[0].count * LAYERS)
        cache.resize(slots)
        step(f"{share:.0%} of the slots")
        read(f"{share:.0%} of the slots")
        step(f"{share:.0%} of the slots, used")

    # A chat that leaves room for all experts, while other programs come and go.
    memory.limit = int(usual + 1.1 * everything)
    for times in range(6):
        for pressure in (1, 2, 4):
            pending = use(layers, wait=False)  # As in a reply, the GPU is still busy.
            mx.synchronize()
            del pending
            try:
                memory.allocate(0)
            except MemoryError as error:
                problems.append(f"Pressure {pressure}, time {times + 1}: {error}")
                return problems
            step(f"Pressure {pressure}, time {times + 1}")
    read("After the pressure")
    held = ProcessUsage.read().footprint
    if held > memory.limit + NOISE:
        problems.append(f"The process takes {held / MIB:.0f} MB, more than its target of {memory.limit / MIB:.0f} MB")
    return problems


def main() -> int:
    with tempfile.TemporaryDirectory() as folder:
        problems = check(folder)
    for problem in problems:
        print(f"FAIL  {problem}")
    print("The experts' memory is counted right." if not problems else f"{len(problems)} problems.")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
