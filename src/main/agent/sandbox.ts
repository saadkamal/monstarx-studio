/**
 * The sandbox for the commands the agent runs on a Mac.
 *
 * A model decides what to run, and text it reads can try to steer it, so its
 * commands get far less than the user has: they may change files only in the
 * chosen folder, may not read the rest of the home folder, and reach no
 * network unless the user allows it. macOS enforces this with the same
 * sandbox App Store apps run in, for a command and everything it starts.
 *
 * Everything is refused unless it is allowed here. That matters most for the
 * services a program can ask to act for it: opening other apps, scripting
 * them, or starting programs outside the sandbox.
 */

import { dirname, join } from 'node:path'
import type { CommandAccess } from '@shared/types'
import { gitFolderElsewhere, hooksFolders, mayBeRepository, worktreeOf } from './git'
import { isWithin } from './guard'

export const SANDBOX_EXEC = '/usr/bin/sandbox-exec'

export interface SandboxOptions {
  /** The chosen folder, with links resolved. */
  folder: string
  /** For temporary files. Commands may write here too. */
  temp: string
  /** For what package managers download. */
  cache: string
  /** Where the full text of long outputs is kept. Commands may only read here. */
  output: string
  /** The user's home folder. */
  home: string
  /** The system's own temporary folder for this user, where Apple's tools keep small caches. */
  systemTemp: string
}

/** The repositories found in the chosen folder. */
export interface Repositories {
  /** Folders with a `.git` in them. */
  worktrees: string[]
  /** Those Git may take for a repository themselves, under a name of their own. */
  bare: string[]
}

/**
 * What programs keep in the home folder that commands need to read: language
 * tools and their settings. Nothing with passwords or keys belongs here.
 */
const TOOLS_IN_HOME = [
  '.asdf',
  '.bun',
  '.cargo/bin',
  '.cargo/env',
  '.cargo/registry',
  '.cargo/git',
  '.config/git/attributes',
  '.config/git/config',
  '.config/git/ignore',
  '.config/mise',
  '.deno',
  '.fnm',
  '.gitconfig',
  '.gitignore',
  '.gitignore_global',
  '.gem/ruby',
  '.local/bin',
  '.local/lib',
  '.local/pipx',
  '.local/share/fnm',
  '.local/share/mise',
  '.local/share/pnpm',
  '.local/share/uv/python',
  '.local/share/uv/tools',
  '.local/state/fnm_multishells',
  '.m2/repository',
  '.nvm',
  '.pyenv',
  '.rbenv',
  '.rustup',
  '.sdkman',
  '.swiftpm',
  '.volta',
  'go/bin',
  'go/pkg',
  'Library/Developer/Toolchains',
  'Library/pnpm',
  'Library/Python',
  'Library/Application Support/fnm',
]

/** The system services ordinary command-line programs ask for. */
const SERVICES = [
  'com.apple.system.opendirectoryd.libinfo',
  'com.apple.system.opendirectoryd.membership',
  'com.apple.system.DirectoryService.libinfo_v1',
  'com.apple.system.DirectoryService.membership_v1',
  'com.apple.system.logger',
  'com.apple.system.notification_center',
  'com.apple.logd',
  'com.apple.bsd.dirhelper',
  'com.apple.CoreServices.coreservicesd',
  'com.apple.cfprefsd.agent',
  'com.apple.cfprefsd.daemon',
  'com.apple.FSEvents',
  'com.apple.PowerManagement.control',
]

/**
 * What reaching the internet takes besides sockets: names, certificates and
 * proxies. Not the service that also hands out what is in the user's keychain.
 */
const NETWORK_SERVICES = [
  'com.apple.SystemConfiguration.configd',
  'com.apple.SystemConfiguration.DNSConfiguration',
  'com.apple.dnssd.service',
  'com.apple.networkd',
  'com.apple.nehelper',
  'com.apple.trustd',
  'com.apple.trustd.agent',
  'com.apple.ocspd',
  'com.apple.cfnetwork.cfnetworkagent',
  // Without it, Apple's curl and Python accept no certificate.
  'com.apple.TrustEvaluationAgent',
]

const quote = (text: string) => `"${text.replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`
const subpaths = (paths: string[]) => paths.map((path) => `(subpath ${quote(path)})`).join(' ')
/** Text as a literal part of a regular expression in a profile, which cannot hold a quote. */
const literal = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll('"', '.')
const regex = (source: string) => `(regex #"${source}")`

/**
 * In a repository, by its path: where programs are named that Git runs, later
 * and outside the sandbox. A rebase that was begun runs what its list says.
 */
const GIT_RUNS = '(.*/)?((hooks|rebase-merge)(/|$)|(config(\\.worktree)?(\\.lock)?|commondir)$)'
/** Branches may have any of these names. */
const GIT_REFS = '(logs/)?refs/'
/** Where a repository has a file called HEAD. */
const GIT_HEADS = '((worktrees/[^/]+/)?(logs/)?|(logs/)?refs/remotes/[^/]+/)HEAD$'
/**
 * What of a repository may not be deleted or moved: its history, and folders
 * with a HEAD in them. `HEAD` itself is not among it, as Git replaces that all
 * the time.
 */
const GIT_STAYS = `(${[
  'logs(/HEAD|/refs(/remotes(/[^/]+)?)?)?',
  'refs(/heads|/remotes(/[^/]+)?)?',
  'worktrees(/[^/]+(/logs)?)?',
  'objects(/pack|/[0-9a-f][0-9a-f](/[0-9a-f]+)?|/pack/[^/]+\\.(pack|idx|rev))?',
].join('|')})$`

/**
 * What commands may not do to a repository, though it is in the folder: name
 * programs for Git to run, put another repository in its place, or throw away
 * its history, of which no copy is kept. What remains is enough to find every
 * commit again.
 *
 * Nor may they make a new one. Git takes any folder with a HEAD and a few
 * others in it for a repository, and obeys the settings there. So a HEAD can
 * be made nowhere else, and no folder with one be moved or cloned.
 */
function gitRules(options: SandboxOptions, elsewhere: string | null, found: Repositories): string {
  const { folder, temp, cache, systemTemp } = options
  const places = [folder, temp, cache].map(literal).concat(`${literal(systemTemp)}/tmp\\.[^/]*`)
  // `.git` and `project.git`, however they are written.
  const git = `^(${places.join('|')})/(.*/)?[^/]*\\.[Gg][Ii][Tt]`
  const others = [...(elsewhere ? [elsewhere] : []), ...found.bare]
  const repositories = [`${git}/`, ...others.map((path) => `^${literal(path)}/`)]
  const all = (rest: string) => repositories.map((start) => regex(start + rest))
  const none = (rules: string[]) => rules.map((rule) => `(require-not ${rule})`).join(' ')

  const worktree = worktreeOf(folder)
  const hooks = [...(worktree ? [worktree] : []), ...found.worktrees]
    .flatMap((each) => hooksFolders(each, options.home))
    .filter((path) => path !== folder && isWithin(folder, path))
  const around = [...hooks, ...found.bare]
    .filter((path) => path !== folder)
    .flatMap((path) => parents(path).filter((each) => each !== folder && isWithin(folder, each)))
  const deny = (what: string, rules: string[]) =>
    rules.length > 0 ? `(deny ${what}\n  ${[...new Set(rules)].join('\n  ')})` : ''
  return [
    deny('file-write*', [regex(`${git}$`), regex(`${git}/modules(/[^/]+)*$`)]),
    ...all(GIT_RUNS).map((rule, index) =>
      deny('file-write*', [
        `(require-all ${rule} (require-not ${regex((repositories[index] ?? '') + GIT_REFS)}))`,
      ]),
    ),
    deny('file-write*', [
      `(require-all ${regex('/[Hh][Ee][Aa][Dd]$')} (require-not (vnode-type DIRECTORY)) ${none(all(GIT_HEADS))})`,
    ]),
    deny('file-clone', ['(vnode-type DIRECTORY)']),
    deny('file-write-unlink', all(GIT_STAYS)),
    deny(
      'file-write*',
      hooks.map((path) => `(subpath ${quote(path)})`),
    ),
    // Nor by moving a folder around them away for a moment.
    deny(
      'file-write-unlink',
      around.map((path) => `(literal ${quote(path)})`),
    ),
  ]
    .filter(Boolean)
    .join('\n')
}

/** The sandbox profile for a command with this access, in Apple's profile language. */
export function sandboxProfile(
  options: SandboxOptions,
  access: Exclude<CommandAccess, 'full'>,
  found: Repositories = { worktrees: [], bare: [] },
): string {
  const { folder, temp, cache, output, home, systemTemp } = options
  const git = gitFolderElsewhere(folder)
  const bare = mayBeRepository(folder) ? [folder, ...found.bare] : found.bare
  const writable = [folder, temp, cache, ...(git ? [git] : [])]
  // Apple's compilers keep their caches beside the user's temporary folder, in `C`.
  const systemCache = join(dirname(systemTemp), 'C')
  return `(version 1)
(deny default)
(allow process-exec* process-fork)
(allow signal process-info* (target same-sandbox))
(allow sysctl-read)
(allow system-info)
; What applies to every app, such as the language, but no app's own settings.
(allow user-preference-read (preference-domain "kCFPreferencesAnyApplication"))
(allow ipc-posix* (ipc-posix-name-prefix "apple."))
(allow ipc-posix-sem)
(allow pseudo-tty)
(allow mach-lookup ${SERVICES.map((name) => `(global-name ${quote(name)})`).join(' ')})

; Reading: programs and the system, but not the user's own files.
(allow file-read* file-test-existence file-map-executable)
(deny file-read-data ${subpaths(['/Users', '/Volumes', '/private/var/folders', home])})
(allow file-read-data ${subpaths([...writable, output])})
; What is typed into the user's own terminals.
(deny file-read-data (require-all (regex #"^/dev/ttys") (require-not (extension "com.apple.sandbox.pty"))))
(allow file-read-data ${subpaths(TOOLS_IN_HOME.map((name) => join(home, name)))})
(allow file-read-data ${subpaths([join(systemCache, 'clang')])})
(allow file-read-data (regex #"^${literal(systemTemp)}/(xcrun_db|tmp\\.)"))
; mktemp puts its files there whatever TMPDIR says.
; Apple's tools list a folder's parents to find where they are.
(allow file-read-data ${parents(folder)
    .map((path) => `(literal ${quote(path)})`)
    .join(' ')})

; Writing: the chosen folder and temporary files.
(allow file-write* ${subpaths(writable)})
(allow file-write* ${subpaths([join(systemCache, 'clang')])} (regex #"^${literal(systemTemp)}/(xcrun_db|tmp\\.)"))
(allow file-write* file-ioctl file-read-data
  (literal "/dev/null") (literal "/dev/zero") (literal "/dev/tty") (literal "/dev/ptmx")
  (literal "/dev/dtracehelper") (literal "/dev/stdout") (literal "/dev/stderr")
  (regex #"^/dev/fd/")
  ; Only terminals it opened itself, not those of other programs.
  (require-all (regex #"^/dev/ttys") (extension "com.apple.sandbox.pty")))
; Another folder in the place of one of these would be open to the next command, or to the app.
(deny file-write-unlink ${[folder, temp, cache].map((path) => `(literal ${quote(path)})`).join(' ')})
${gitRules(options, git, { ...found, bare })}

; Programs may talk to servers they start themselves, on this computer.
(allow network-bind network-inbound (local ip "localhost:*"))
(allow network-outbound (remote ip "localhost:*"))
(allow network* ${subpaths([folder, temp])})
${
  access === 'internet'
    ? `(allow network-outbound network-inbound network-bind)
(allow system-socket)
(allow mach-lookup ${NETWORK_SERVICES.map((name) => `(global-name ${quote(name)})`).join(' ')})
(deny network-outbound (remote unix-socket))
(allow network-outbound (literal "/private/var/run/mDNSResponder"))
(allow network* ${subpaths([folder, temp])})`
    : ''
}
`
}

/** The folders above a folder, up to the root. */
function parents(folder: string): string[] {
  const above: string[] = []
  for (let at = dirname(folder); ; at = dirname(at)) {
    above.push(at)
    if (at === dirname(at)) return above
  }
}
