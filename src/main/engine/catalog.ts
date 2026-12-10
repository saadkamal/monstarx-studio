/**
 * The engine builds this version of the app installs.
 *
 * Every build is pinned to an exact source, so two installs of the same app
 * version run the same engine code.
 */

export interface EngineSpec {
  /** Names the environment folder; change it whenever the spec changes. */
  id: string
  /** Python version for the environment. */
  python: string
  /** A pip requirement for the engine package. */
  requirement: string
  /** Extra environment variables for building the package. */
  buildEnv: Record<string, string>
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
export const MLX_ENGINE: EngineSpec = {
  id: 'mlx-lm-9e1accb7',
  python: '3.12',
  requirement:
    'mlx-lm @ https://github.com/ml-explore/mlx-lm/archive/9e1accb772d078c8702a5173b0ba4dfc3d50d030.zip',
  buildEnv: { SETUPTOOLS_SCM_PRETEND_VERSION_FOR_MLX_LM: '0.32.3.dev28+g9e1accb77' },
}
