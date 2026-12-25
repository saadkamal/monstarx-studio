/**
 * The environment the agent's commands run in.
 *
 * An app opened from the Dock gets a bare PATH, without Homebrew, Node or
 * anything else the user added to their shell. So the user's own shell is
 * asked for its PATH, once. Nothing else is taken from it: variables there
 * often hold keys, and a command a model wrote has no business with them.
 */

import { spawn } from 'node:child_process'
import { delimiter, join } from 'node:path'

const SHELL_TIMEOUT_MS = 5000
const MARK = '__MONSTARX_PATH__'

/** What a command may see of the app's own environment. */
const KEPT = [
  'HOME',
  'USER',
  'LOGNAME',
  'SHELL',
  'LANG',
  'LC_ALL',
  'LC_CTYPE',
  'TZ',
  // Windows programs do not start without these.
  'SystemRoot',
  'SystemDrive',
  'windir',
  'ComSpec',
  'PATHEXT',
  'USERNAME',
  'USERPROFILE',
  'HOMEDRIVE',
  'HOMEPATH',
  'APPDATA',
  'LOCALAPPDATA',
  'ProgramData',
  'ProgramFiles',
  'ProgramFiles(x86)',
  'ProgramW6432',
  'CommonProgramFiles',
  'PROCESSOR_ARCHITECTURE',
  'NUMBER_OF_PROCESSORS',
  'PSModulePath',
]

let shellPath: Promise<string | null> | null = null

/** The PATH of the user's login shell, or null when it does not say in time. */
function loginShellPath(): Promise<string | null> {
  shellPath ??= new Promise((resolve) => {
    if (process.platform === 'win32') {
      resolve(null) // Windows gives every app the user's PATH.
      return
    }
    const shell = process.env.SHELL || '/bin/zsh'
    const child = spawn(shell, ['-ilc', `printf '%s%s%s' ${MARK} "$PATH" ${MARK}`], {
      stdio: ['ignore', 'pipe', 'ignore'],
      env: { ...process.env, DISABLE_AUTO_UPDATE: 'true' },
      detached: true,
    })
    let output = ''
    const finish = () => {
      clearTimeout(timer)
      resolve(new RegExp(`${MARK}(.+)${MARK}`, 's').exec(output)?.[1] ?? null)
    }
    const timer = setTimeout(() => {
      if (child.pid) {
        try {
          process.kill(-child.pid, 'SIGKILL')
        } catch {
          // It ended just now.
        }
      }
      finish()
    }, SHELL_TIMEOUT_MS)
    child.stdout.on('data', (data: Buffer) => {
      output += data.toString('utf8')
    })
    child.on('error', finish)
    child.on('close', finish)
  })
  return shellPath
}

const USUAL_FOLDERS = [
  '/opt/homebrew/bin',
  '/usr/local/bin',
  '/usr/bin',
  '/bin',
  '/usr/sbin',
  '/sbin',
]

/**
 * Everything a command's environment holds. `temp` is a folder for temporary
 * files, and `cache` one for downloads in place of those in the home folder,
 * which commands in the sandbox may not write to. Programs outside it use the
 * user's own: they must not start what a command in it left in theirs.
 */
export async function commandEnvironment(
  temp: string,
  cache: string | null,
): Promise<Record<string, string>> {
  const kept = Object.fromEntries(
    Object.entries(process.env).filter(
      (entry): entry is [string, string] =>
        entry[1] !== undefined &&
        KEPT.some((name) => name.toLowerCase() === entry[0].toLowerCase()),
    ),
  )
  const own = process.env.PATH ?? process.env.Path ?? ''
  const folders =
    process.platform === 'win32'
      ? own.split(delimiter)
      : [
          ...((await loginShellPath()) ?? '').split(delimiter),
          ...own.split(delimiter),
          ...USUAL_FOLDERS,
        ]
  return {
    ...kept,
    LANG: process.env.LANG ?? 'en_US.UTF-8',
    PATH: [...new Set(folders.filter(Boolean))].join(delimiter),
    TMPDIR: temp,
    TEMP: temp,
    TMP: temp,
    TERM: 'dumb',
    NO_COLOR: '1',
    // Nobody is there to answer a program that asks, or to page through its output.
    CI: '1',
    PAGER: 'cat',
    GIT_PAGER: 'cat',
    GIT_TERMINAL_PROMPT: '0',
    GIT_EDITOR: 'true',
    // Files in the folder can pose as a repository, whose settings name programs to run.
    GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: 'safe.bareRepository',
    GIT_CONFIG_VALUE_0: 'explicit',
    npm_config_update_notifier: 'false',
    npm_config_fund: 'false',
    PIP_DISABLE_PIP_VERSION_CHECK: '1',
    ...(cache === null ? {} : cachesIn(cache)),
  }
}

/** Has package managers keep their downloads in a folder of the agent's. */
function cachesIn(cache: string): Record<string, string> {
  return {
    XDG_CACHE_HOME: cache,
    npm_config_cache: join(cache, 'npm'),
    // The user's own npm settings can hold a key, so commands cannot read them.
    npm_config_userconfig: join(cache, 'npmrc'),
    PIP_CACHE_DIR: join(cache, 'pip'),
    PYTHONPYCACHEPREFIX: join(cache, 'pycache'),
    GOCACHE: join(cache, 'go-build'),
    GOPATH: join(cache, 'go'),
    GOFLAGS: '-modcacherw',
  }
}
