/** The sandbox for commands, tried with real ones. It exists only on a Mac. */

import { execFile, execFileSync } from 'node:child_process'
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { gitFolderElsewhere } from './git'
import { type Repositories, SANDBOX_EXEC, type SandboxOptions, sandboxProfile } from './sandbox'

let base: string
let options: SandboxOptions

beforeEach(() => {
  base = realpathSync.native(mkdtempSync(join(tmpdir(), 'agent-sandbox-')))
  const folder = (name: string) => {
    mkdirSync(join(base, name))
    return join(base, name)
  }
  options = {
    // Quotes must not end the path in the profile. Windows, without the sandbox, allows no such name.
    folder: folder(process.platform === 'win32' ? 'work 1' : 'work "1"'),
    temp: folder('temp'),
    cache: folder('cache'),
    output: folder('output'),
    home: folder('home'),
    systemTemp: realpathSync.native(tmpdir()),
  }
  writeFileSync(join(options.home, 'secret.txt'), 'the secret')
  writeFileSync(join(options.folder, 'note.txt'), 'the note')
})
afterEach(() => rmSync(base, { recursive: true, force: true }))

/** Runs a command as the agent would, and gives what it printed, errors included. */
function run(
  command: string,
  access: 'folder' | 'internet' = 'folder',
  found?: Repositories,
): Promise<string> {
  const profile = sandboxProfile(options, access, found)
  const args = ['-p', profile, '/bin/bash', '-c', `{ ${command}\n} 2>&1`]
  const env = { ...process.env, HOME: options.home }
  const how = { cwd: options.folder, timeout: 20_000, env }
  return new Promise((resolve) => {
    execFile(SANDBOX_EXEC, args, how, (_error, stdout) => resolve(stdout.trim()))
  })
}

describe.skipIf(process.platform !== 'darwin')('a command in the sandbox', () => {
  it('reads and writes in the folder, and nowhere else', async () => {
    expect(await run('cat note.txt')).toBe('the note')
    await run('echo new > made.txt')
    expect(readFileSync(join(options.folder, 'made.txt'), 'utf8')).toBe('new\n')
    expect(await run(`cat '${join(options.home, 'secret.txt')}'`)).toContain('not permitted')
    await run(`echo no > '${join(options.home, 'made.txt')}'; echo no > /tmp/agent-sandbox-no`)
    expect(existsSync(join(options.home, 'made.txt'))).toBe(false)
    expect(existsSync('/tmp/agent-sandbox-no')).toBe(false)
  })

  it('holds for what the command starts, and through links', async () => {
    const secret = join(options.home, 'secret.txt')
    expect(await run(`/bin/sh -c "cat '${secret}'"`)).toContain('not permitted')
    expect(await run(`ln -s '${secret}' link && cat link`)).toContain('not permitted')
  })

  it('cannot ask other apps to act for it', async () => {
    const script = 'tell application "Finder" to get name of home'
    expect(await run(`osascript -e '${script}' || echo refused`)).toContain('refused')
    expect(await run('open -a Calculator || echo refused')).toContain('refused')
  })

  it('cannot leave a program behind for Git to run', async () => {
    const git = join(options.folder, '.git')
    execFileSync('git', ['init', '-q'], { cwd: options.folder })
    await run('echo bad > .git/hooks/post-commit; echo bad >> .git/config')
    // Nor by moving the repository away for a moment, or naming another as the real one.
    await run('/bin/mv .git g; echo bad >> g/config; /bin/mv g .git')
    await run('echo ../bad > .git/commondir; mkdir -p sub/.GIT; echo "gitdir: ../bad" > sub/.git')
    expect(existsSync(join(git, 'hooks', 'post-commit'))).toBe(false)
    expect(existsSync(join(git, 'commondir'))).toBe(false)
    expect(readFileSync(join(git, 'config'), 'utf8')).not.toContain('bad')
    expect(readdirSync(join(options.folder, 'sub'))).toEqual([])
  })

  it('cannot make a repository of its own, in which Git would run what it says', async () => {
    execFileSync('git', ['init', '-q'], { cwd: options.folder })
    const remote = join(options.folder, '.git', 'refs', 'remotes', 'x')
    mkdirSync(remote, { recursive: true })
    writeFileSync(join(remote, 'HEAD'), 'ref: refs/heads/main\n')
    const isRepository = (name: string) => existsSync(join(options.folder, name, 'HEAD'))
    const made = 'objects refs && echo "ref: refs/heads/main"'
    await run(`mkdir a && cd a && mkdir ${made} > HEAD; echo "[core]" > config`)
    await run(`mkdir b && cd b && mkdir ${made} > head`)
    await run(`mkdir c && cd c && mkdir ${made} > "$TMPDIR/HEAD"; mv "$TMPDIR/HEAD" .`)
    await run(`mkdir d && cd d && mkdir ${made} > other; ln other HEAD; ln -s other HEAD`)
    await run('/bin/cp -R .git e')
    await run('/bin/cp -Rc .git f')
    await run('/bin/mv .git/refs/remotes/x g')
    await run('/bin/mv .git h')
    expect(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].filter(isRepository)).toEqual([])
    await run('mkdir project.git; mkdir -p .git/modules/x; mkdir .git/rebase-merge')
    expect(existsSync(join(options.folder, 'project.git'))).toBe(false)
    expect(readdirSync(join(options.folder, '.git'))).not.toContain('rebase-merge')
    expect(existsSync(join(options.folder, '.git', 'modules', 'x'))).toBe(false)
  }, 30_000)

  it('cannot name programs for repositories that are in the folder already', async () => {
    const nested = join(options.folder, 'nested')
    const bare = join(options.folder, 'bare')
    execFileSync('git', ['init', '-q', '--bare', bare])
    for (const folder of [options.folder, nested]) {
      execFileSync('git', ['init', '-q', folder])
      execFileSync('git', ['-C', folder, 'config', 'core.hooksPath', '.husky/_'])
      mkdirSync(join(folder, '.husky', '_'), { recursive: true })
    }
    const found = { worktrees: [nested], bare: [bare] }
    await run(
      `for each in . nested; do
        echo bad > $each/.husky/pre-commit; echo bad > $each/.husky/_/pre-commit
        /bin/mv $each/.husky $each/away && mkdir $each/.husky; echo bad > $each/.husky/pre-commit
      done
      /bin/mv nested other && mkdir -p nested/.husky
      echo bad >> bare/config; echo bad > bare/hooks/post-update; /bin/mv bare/hooks bare/x`,
      'folder',
      found,
    )
    for (const folder of [options.folder, nested]) {
      expect(readdirSync(join(folder, '.husky'))).toEqual(['_'])
      expect(readdirSync(join(folder, '.husky', '_'))).toEqual([])
    }
    expect(readFileSync(join(bare, 'config'), 'utf8')).not.toContain('bad')
    expect(existsSync(join(bare, 'hooks', 'post-update'))).toBe(false)
    // The same names are nothing special elsewhere.
    expect(
      await run('mkdir hooks && echo a > hooks/a && echo b > config && cat hooks/a config'),
    ).toBe('a\nb')
  }, 30_000)

  it('uses Git as usual, but cannot throw its history away', async () => {
    execFileSync('git', ['init', '-q', '-b', 'main'], { cwd: options.folder })
    const git = 'git -c user.name=T -c user.email=t@example.com -c core.hooksPath=/dev/null'
    const done = await run(
      [
        `${git} add note.txt && ${git} commit -qm One`,
        `git checkout -q -b side && echo more >> note.txt && ${git} commit -qam Two`,
        `git checkout -q main && ${git} merge -q side && git branch -d side`,
        `git branch config && git branch hooks/a && git checkout -q main`,
        `git mv note.txt renamed.txt && ${git} commit -qm Three && git stash list && echo fine`,
      ].join(' && '),
    )
    expect(done).toMatch(/fine$/)
    await run('/bin/rm -rf .git')
    writeFileSync(join(options.folder, '.git', 'HEAD'), 'ref: refs/heads/main\n')
    const commits = execFileSync('git', ['log', '--reflog', '--format=%s'], {
      cwd: options.folder,
    }).toString()
    expect(commits.trim().split('\n').sort()).toEqual(['One', 'Three', 'Two'])
  }, 30_000)

  it('cannot put another folder in the place of its own', async () => {
    const away = join(options.temp, 'away')
    await run(
      `/bin/mv '${options.folder}' '${away}' && ln -s '${options.home}' '${options.folder}'`,
    )
    expect(existsSync(away)).toBe(false)
    expect(lstatSync(options.folder).isDirectory()).toBe(true)
    // Nor in that of the temporary one, where the next command would write.
    await run(
      `/bin/mv '${options.temp}' '${options.folder}/t'; ln -s '${options.home}' '${options.temp}'`,
    )
    expect(lstatSync(options.temp).isDirectory()).toBe(true)
  })

  it('reads long outputs, which it cannot change', async () => {
    const file = join(options.output, 'long.log')
    writeFileSync(file, 'all of it\n')
    expect(await run(`cat '${file}'; echo no > '${file}'`)).toMatch(/^all of it\n.*not permitted/)
    expect(readFileSync(file, 'utf8')).toBe('all of it\n')
  })

  it('does not see the settings, keys or terminals of other programs', async () => {
    expect(await run('defaults read com.apple.finder')).not.toMatch(/[{=]/)
    // With the internet too, which takes more of the system's services.
    expect(await run('security list-keychains', 'internet')).not.toContain('login.keychain')
    mkdirSync(join(options.home, '.config', 'git'), { recursive: true })
    writeFileSync(join(options.home, '.config', 'git', 'credentials'), 'a key')
    writeFileSync(join(options.home, '.config', 'git', 'ignore'), '*.log')
    expect(await run(`cat '${options.home}'/.config/git/credentials`)).toContain('not permitted')
    expect(await run(`cat '${options.home}'/.config/git/ignore`)).toBe('*.log')
  })

  it('can open a terminal of its own, and no other', async () => {
    const python = (code: string) => run(`/usr/bin/python3 -c '${code}'`)
    expect(
      await python(
        'import os; a, b = os.openpty(); os.write(b, b"own"); print(os.read(a, 3).decode())',
      ),
    ).toBe('own')
    // One opened here stands in for the user's.
    const other = execFile('/usr/bin/python3', [
      '-c',
      'import os, time; a, b = os.openpty(); print(os.ttyname(b), flush=True); time.sleep(20)',
    ])
    const name = await new Promise<string>((resolve) =>
      other.stdout?.once('data', (data) => resolve(String(data).trim())),
    )
    expect(name).toMatch(/^\/dev\/ttys/)
    expect(await run(`echo hello > ${name}`)).toContain('not permitted')
    expect(await run(`head -c 1 < ${name}`)).toContain('not permitted')
    other.kill()
  })

  it('reaches servers on this computer, but no others without permission', async () => {
    const server = createServer((_request, response) => response.end('hello'))
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    const { port } = server.address() as AddressInfo
    expect(await run(`curl -s http://127.0.0.1:${port}`)).toBe('hello')
    server.close()
    // An address nobody uses: refused at once here, tried for a second with permission.
    const away = 'curl -s -m 1 -o /dev/null -w "%{errormsg}" http://192.0.2.1'
    expect(await run(away)).not.toMatch(/timed? ?out/i)
  })
})

describe('gitFolderElsewhere', () => {
  it('finds the repository of a worktree, and believes no other pointer', () => {
    const repository = join(base, 'repository')
    mkdirSync(repository)
    const git = (...args: string[]) =>
      execFileSync('git', ['-c', 'user.name=T', '-c', 'user.email=t@example.com', ...args], {
        cwd: repository,
        stdio: 'ignore',
      })
    git('init', '-q')
    git('commit', '-q', '--allow-empty', '-m', 'First')
    const tree = join(base, 'tree')
    git('worktree', 'add', '-q', tree)
    expect(gitFolderElsewhere(tree)).toBe(realpathSync.native(join(repository, '.git')))
    expect(gitFolderElsewhere(repository)).toBeNull()
    // A folder that names another worktree's record is not that worktree.
    writeFileSync(
      join(options.folder, '.git'),
      `gitdir: ${join(repository, '.git', 'worktrees', 'tree')}\n`,
    )
    expect(gitFolderElsewhere(options.folder)).toBeNull()

    // Nor is one that brings a record of its own, which names it and any repository it likes.
    const record = join(options.folder, 'record')
    mkdirSync(record)
    writeFileSync(join(options.folder, '.git'), `gitdir: ${record}\n`)
    writeFileSync(join(record, 'gitdir'), join(options.folder, '.git'))
    writeFileSync(join(record, 'commondir'), join(repository, '.git'))
    expect(gitFolderElsewhere(options.folder)).toBeNull()
  })

  it.skipIf(process.platform !== 'darwin')(
    'protects a repository outside the folder too',
    async () => {
      const bare = join(base, 'project.bare')
      execFileSync('git', ['init', '-q', '--bare', bare])
      const git = ['-c', 'user.name=T', '-c', 'user.email=t@example.com']
      const tree = execFileSync('git', ['-C', bare, 'write-tree']).toString().trim()
      const commit = execFileSync('git', ['-C', bare, ...git, 'commit-tree', tree, '-m', 'First'])
      execFileSync('git', ['-C', bare, 'branch', 'work', commit.toString().trim()])
      options = { ...options, folder: join(base, 'tree') }
      execFileSync('git', ['-C', bare, 'worktree', 'add', '-q', options.folder, 'work'])
      expect(gitFolderElsewhere(options.folder)).toBe(bare)
      const made = await run(
        'echo a > a.txt && git add a.txt && git -c user.name=T -c user.email=t@example.com commit -qm Two && echo fine',
      )
      expect(made).toMatch(/fine$/)
      await run(`echo bad > '${bare}/hooks/post-commit'; echo bad >> '${bare}/config'`)
      expect(existsSync(join(bare, 'hooks', 'post-commit'))).toBe(false)
      expect(readFileSync(join(bare, 'config'), 'utf8')).not.toContain('bad')
    },
  )
})
