# Contributing

Thanks for your interest in MonstarX Studio. This page covers how to set up, how the code is organised and what a change needs before it merges.

## Set up

You need a Mac with Apple silicon and Node.js 22 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts the app with hot reload for the interface. Changes to the app core restart the app.

To try things without touching your real settings and chats, give the app its own data folder:

```bash
MONSTARX_STUDIO_DATA=/tmp/studio-scratch npm run dev
```

## Before you open a pull request

```bash
npm run check
```

This runs the type checker, the linter and the unit tests. For a change to the engine, loading or chat, also run the end-to-end test with a small model:

```bash
MXS_E2E_PYTHON=/path/to/python MXS_E2E_MODEL=/path/to/small-mlx-model npm run test:e2e
```

Any interpreter with mlx-lm works for `MXS_E2E_PYTHON`, including the one the app installs under its data folder. `mlx-community/Qwen3-0.6B-4bit` is a good test model: it is 335 MB and supports thinking.

`npm run format` fixes formatting and import order.

## Where things live

| Folder             | What is in it                                                      |
| ------------------ | ------------------------------------------------------------------ |
| `src/shared`       | Types and pure functions used on both sides, and the IPC contract. |
| `src/main`         | The app core: models, engine, chat, storage.                       |
| `src/preload`      | The bridge that exposes `window.studio` to the interface.          |
| `src/renderer`     | The interface: React components and one state store.               |
| `resources/engine` | Python scripts that run inside the engine's environment.           |
| `e2e`              | End-to-end tests that drive the built app.                         |
| `build`            | The app icon, used when packaging.                                 |

[docs/architecture.md](docs/architecture.md) explains how the parts fit together.

## How we write code

- **The app core does not trust the interface.** Anything that crosses the bridge is rebuilt from known fields in `src/main/validate.ts`. New IPC channels go into `src/shared/ipc.ts` first; the compiler then points at everything that needs to change.
- **Modules do one thing and do not know about Electron unless they must.** Model inspection, the engine manager, the chat service and the stores take their dependencies as arguments, which is what makes them testable without a window.
- **Comments say why.** The code already says what it does. A comment earns its place by explaining a constraint, a trade-off or a surprise.
- **Tests go next to the code** as `*.test.ts`, and test behaviour through the module's public functions.
- **No new runtime dependencies in the app core** without a good reason. It currently has none beyond Electron and Node.

## How we write the interface

- **Plain words.** "Thinking", not `enable_thinking`. "Reply length", not `max_tokens`. If a term needs explaining, pick another one.
- **One obvious next step per screen.** Choose model, then Load, then Send. Advanced options sit behind "More".
- **Every error says what happened and what to do next**, with the technical details one click away.
- **Monochrome.** Colour is for status only. Tokens are in `src/renderer/src/styles.css`; use them instead of literal colours, and check both light and dark.
- **Keyboard and screen readers.** Every control has a name and a visible focus state.

## Reporting bugs

Please include what you did, what you expected and what happened. For a model that will not load, the "Copy details" button on the error and the engine log at the bottom of the model panel have what we need.
