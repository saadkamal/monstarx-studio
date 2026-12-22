"""The drafts that Memory Saver uses, listed in drafts.json for the app as well.

Each was trained for one model, and is a separate download from a fixed version
of its repository. It works with every model of the same shape, such as a
fine-tuned version. It then guesses less well, which costs speed but never
changes what the model says.
"""

import fcntl
import hashlib
import json
from pathlib import Path


def find(config):
    """The draft for a model with this config, or None."""
    text = config.get("text_config", config)
    shape = [text.get(k) for k in ("num_hidden_layers", "hidden_size", "vocab_size")]
    for draft in json.loads(Path(__file__).with_name("drafts.json").read_text()):
        if config.get("model_type") in draft["architectures"] and shape == [
            draft[k] for k in ("layers", "hiddenSize", "vocabulary")
        ]:
            return draft
    return None


def matches(path, size, digest):
    if not path.is_file() or path.stat().st_size != size:
        return False
    with path.open("rb", buffering=0) as source:
        fcntl.fcntl(source.fileno(), fcntl.F_NOCACHE, 1)
        return hashlib.file_digest(source, "sha256").hexdigest() == digest


def download(draft, root):
    """The folder with a draft's files. It downloads those that are not there."""
    from huggingface_hub import hf_hub_download

    folder = root / "draft" / draft["revision"]
    folder.mkdir(parents=True, exist_ok=True)
    for name, file in draft["files"].items():
        path = folder / name
        if matches(path, file["bytes"], file["sha256"]):
            continue
        hf_hub_download(
            draft["repo"],
            name,
            revision=draft["revision"],
            local_dir=folder,
            force_download=path.exists(),
            token=False,
        )
        if not matches(path, file["bytes"], file["sha256"]):
            raise OSError(
                f"The downloaded draft file {name} failed verification. Try loading again."
            )
    return folder
