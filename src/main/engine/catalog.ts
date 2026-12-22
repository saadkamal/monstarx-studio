/**
 * The engine builds this version of the app installs.
 *
 * Every build is pinned to an exact source, so two installs of the same app
 * version run the same engine code. New architectures often land in mlx-lm
 * pull requests before a release, and two of them are not always in one
 * build. So besides the main engine, a model can need its own: such an engine
 * is installed next to the main one, the first time a model that needs it loads.
 */

export interface EngineSpec {
  /** Names the environment folder; change it whenever the spec changes. */
  id: string
  /** How the download list (library/catalog.json) refers to it. */
  name: string
  /** Python version for the environment. */
  python: string
  /** A pip requirement for the engine package. */
  requirement: string
  additionalRequirements: string[]
  /** Extra environment variables for building the package. */
  buildEnv: Record<string, string>
  /**
   * The architectures this engine is installed for. Empty for the main
   * engine, which runs everything it supports. Another engine only runs the
   * architectures listed here, and only those the main engine cannot.
   */
  architectures: string[]
}

/**
 * mlx-lm at the head of pull request #2141, which adds the Qwen4 MoE
 * architecture. It is main plus that architecture, so everything a release
 * runs still runs. Replace it with the PyPI release once the pull request ships.
 *
 * The package is built from a GitHub source archive, so installing it needs no
 * git. An archive carries no git history for setuptools-scm to read the
 * version from, hence the pretend version.
 */
export const MAIN_ENGINE: EngineSpec = {
  id: 'mlx-lm-9e1accb7',
  name: 'main',
  additionalRequirements: ['mlx==0.32.5'],
  python: '3.12',
  requirement:
    'mlx-lm @ https://github.com/ml-explore/mlx-lm/archive/9e1accb772d078c8702a5173b0ba4dfc3d50d030.zip',
  buildEnv: { SETUPTOOLS_SCM_PRETEND_VERSION_FOR_MLX_LM: '0.32.3.dev28+g9e1accb77' },
  architectures: [],
}

/**
 * mlx-lm at the head of pull request #2086, which adds Inkling 2. It branches
 * from an older main than #2141 and lacks Qwen4 MoE, so it runs Inkling only.
 * Remove it once both pull requests are in one release.
 */
export const INKLING_ENGINE: EngineSpec = {
  id: 'mlx-lm-de9a97b3',
  name: 'inkling',
  // The version Memory Saver is built for.
  additionalRequirements: ['mlx==0.32.5'],
  python: '3.12',
  requirement:
    'mlx-lm @ https://github.com/ml-explore/mlx-lm/archive/de9a97b3080b56a8f8de5846c0562c7a84ffba85.zip',
  buildEnv: { SETUPTOOLS_SCM_PRETEND_VERSION_FOR_MLX_LM: '0.32.3.dev30+gde9a97b30' },
  architectures: ['inkling2_loop'],
}

/** Engines installed only for the models that need them. */
export const EXTRA_ENGINES: readonly EngineSpec[] = [INKLING_ENGINE]
