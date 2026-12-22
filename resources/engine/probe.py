"""Report what an engine environment can run, as one JSON line on stdout.

    python -I probe.py

The app reads the line to learn the engine version, the architectures it has
code for, which of those it can show images to, and how much GPU memory MLX
recommends using.
"""

import json
import sys

out = {"python": sys.version.split()[0], "ok": False}
try:
    import mlx.core as mx

    out["mlx"] = getattr(mx, "__version__", None)
    for fn in (getattr(mx, "device_info", None), getattr(getattr(mx, "metal", None), "device_info", None)):
        if fn is None:
            continue
        try:
            out["device"] = {k: v for k, v in fn().items() if isinstance(v, (int, float, str))}
            break
        except Exception:
            pass

    import pkgutil

    import mlx_lm
    import mlx_lm.models
    import mlx_lm.server  # noqa: F401 - the module the app runs

    out["mlx_lm"] = getattr(mlx_lm, "__version__", None)
    model_types = {m.name for m in pkgutil.iter_modules(mlx_lm.models.__path__)}
    try:
        from mlx_lm.utils import MODEL_REMAPPING

        # Architectures that reuse another architecture's code.
        model_types |= set(MODEL_REMAPPING)
    except Exception:
        pass
    out["model_types"] = sorted(model_types)
    try:
        from mlx_lm.processors import PROCESSORS
        from mlx_lm.utils import model_package

        # A model reads images when its code comes with an image processor.
        out["image_model_types"] = sorted(t for t in model_types if model_package({"model_type": t}) in PROCESSORS)
    except Exception:  # noqa: BLE001 - an engine without processors reads text only
        out["image_model_types"] = []
    out["memory_saver"] = False
    # The versions Memory Saver was checked with: Studio's main engine and its Inkling engine.
    if (sys.version_info[:2] == (3, 12) and out["mlx"] == "0.32.5"
            and out["mlx_lm"] in ("0.32.3.dev28+g9e1accb77", "0.32.3.dev30+gde9a97b30")):
        try:
            from pathlib import Path
            sys.dont_write_bytecode = True  # Never write inside the signed app.
            sys.path.insert(0, str(Path(__file__).resolve().parent))
            import memory_saver.experts
            if out["mlx_lm"].endswith("9e1accb77"):
                import memory_saver.runtime  # noqa: F401 - only the main engine runs Qwen4
            out["memory_saver"] = True
        except (ImportError, OSError):
            pass  # An incompatible custom environment still runs fully loaded models.
    out["ok"] = True
except Exception as e:  # noqa: BLE001 - any failure means the engine is unusable
    out["error"] = f"{type(e).__name__}: {e}"
print(json.dumps(out), flush=True)
