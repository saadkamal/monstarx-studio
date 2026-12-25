/**
 * Copies of files that take no space, and next to no time: on a Mac's disk a
 * clone shares its content with the file until one of them changes.
 *
 * Node cannot make one there. Perl, which comes with macOS, can make the
 * system call for it, for thousands of files at once. Without it, or on
 * another kind of disk, files are copied in the ordinary way.
 */

import { spawn, spawnSync } from 'node:child_process'
import { availableParallelism } from 'node:os'

const PERL = '/usr/bin/perl'
/** `clonefileat` for each pair of paths, never by way of a link, and `chflags` to unlock the copy. */
const CLONE = `
$/ = "\\0";
while (defined(my $from = <STDIN>)) {
  my $to = <STDIN>;
  chomp($from, $to);
  my $error = syscall(462, -2, $from, -2, $to, 1) == 0 ? 0 : $! + 0;
  if (!$error) {
    lstat($to);
    if (-f _) { syscall(34, $to, 0) } else { unlink($to); $error = 22 }
  }
  print "$error\\n";
}
`
/** What it says when no file could be cloned there: another disk, or one that cannot. */
const NEVER = new Set(['18', '45', '78'])
/** Below this, starting another program costs more than it saves. */
const FEW = 1000

/** `never` means that trying others is no use. */
export type Cloned = 'done' | 'failed' | 'never'

const outcome = (line: string | undefined): Cloned =>
  line === '0' ? 'done' : line === undefined || NEVER.has(line) ? 'never' : 'failed'
const toInput = (pairs: [from: string, to: string][]): string =>
  pairs.map(([from, to]) => `${from}\0${to}\0`).join('')

/** Clones files to places where nothing is yet, and says how each went. */
export async function cloneAll(pairs: [from: string, to: string][]): Promise<Cloned[]> {
  if (process.platform !== 'darwin') return pairs.map(() => 'never')
  const programs = Math.min(4, availableParallelism(), Math.ceil(pairs.length / FEW))
  const share = Math.ceil(pairs.length / programs)
  const parts = Array.from({ length: programs }, (_, index) =>
    pairs.slice(index * share, (index + 1) * share),
  )
  return (await Promise.all(parts.map(clonePart))).flat()
}

function clonePart(pairs: [from: string, to: string][]): Promise<Cloned[]> {
  return new Promise((resolve) => {
    let output = ''
    const finish = () => {
      const lines = output.split('\n').slice(0, -1)
      resolve(pairs.map((_, index) => outcome(lines[index])))
    }
    const child = spawn(PERL, ['-e', CLONE], { env: {}, stdio: ['pipe', 'pipe', 'ignore'] })
    child.stdout.on('data', (data: Buffer) => {
      output += data.toString('utf8')
    })
    child.on('error', finish)
    child.on('close', finish)
    child.stdin.on('error', () => {}) // it ended early, which its output shows
    child.stdin.end(toInput(pairs))
  })
}

/** Clones one file while everything else waits. */
export function cloneNow(from: string, to: string): Cloned {
  if (process.platform !== 'darwin') return 'never'
  const { stdout } = spawnSync(PERL, ['-e', CLONE], {
    env: {},
    input: toInput([[from, to]]),
    encoding: 'utf8',
  })
  return outcome(stdout?.split('\n')[0] || undefined)
}
