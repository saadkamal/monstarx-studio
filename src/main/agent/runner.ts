/**
 * Runs the agent for one chat, inside the agent's own process.
 *
 * The agent harness does the work of an agent: it asks the model what to do
 * next, runs the tools it picks, gives it the results, and shortens the
 * conversation when it no longer fits. This gives it the app's tools and
 * rules, and turns what it reports into the reply the chat shows.
 */

import { existsSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type * as Harness from '@earendil-works/pi-coding-agent'
import type {
  AgentAnswer,
  AgentHistoryEntry,
  ConnectorCheck,
  DocumentRead,
  FileChange,
  FinishReason,
  ReplyStats,
} from '@shared/types'
import { asRecord } from '../files'
import { ReplyChanges } from './changes'
import { commandEnvironment } from './environment'
import { FolderGuard, isWithin } from './guard'
import { type Action, asksFirst, grantFor, warningOf } from './permissions'
import type { Progress } from './progress'
import { agentPrompt, withNews } from './prompt'
import type { AgentPrompt, AgentSpace, ConnectorLaunch, FromAgent, ModelRoute } from './protocol'
import type { SandboxOptions } from './sandbox'
import { createTools } from './tools'
import { type ConnectorTool, Transcript } from './transcript'

/** What servers the agent signs in to are told it is. */
const APP = 'MonstarX Studio'
/** The name the harness knows the model's server by. */
const PROVIDER = 'studio'
/** How long the first message waits for connectors. */
const CONNECTOR_WAIT_MS = 15_000
const CONNECTOR_PREFIX = 'mcp__'
/** These only ask what a connector has, and tell it nothing. */
const LISTS = new Set(['list_mcp_resources', 'list_mcp_resource_templates'])
const READ = 'read_mcp_resource'
/** Before these run, the harness waits for every connector it has, however long that takes. */
const REACHES_ALL = new Set(['tool_search', READ, ...LISTS])

/** How the app's engines say that a conversation no longer fits. */
const CONTEXT_FULL = /This conversation needs [\d,]+ tokens but the context limit/
const FULL_MARK = 'context_length_exceeded: '

interface Reply {
  prompt: AgentPrompt
  transcript: Transcript
  changes: ReplyChanges
  meter: Meter
  stopped: boolean
  /** The harness's last failure, cleared when a retry goes well. */
  failure: string | null
  finishReason: FinishReason | null
  questions: Map<string, (answer: AgentAnswer) => void>
}

export class AgentRunner {
  private harness: typeof Harness | null = null
  private session: Harness.AgentSession | null = null
  private sessionRoute = ''
  private route: ModelRoute | null = null
  private reply: Reply | null = null
  /** Resolves once the last reply has ended, and reported what it changed. */
  private replied: Promise<void> = Promise.resolve()
  private readonly grants: Set<string>
  private readonly guard: FolderGuard
  private readonly sandbox: SandboxOptions | null
  private connectorTools = (): { name: string }[] => []
  /** Gives the open session a connector, or takes it away. */
  private connect = (_connector: ConnectorLaunch): void => {}
  private disconnect = (_name: string): void => {}
  /** The connectors the open session has, by their id. */
  private readonly given = new Set<string>()
  /** Those that did not connect in time, by their id. They join in when they do connect. */
  private readonly late: Set<string>
  /** What the app core knows of them. */
  private lateTold: string
  /** The session that has waited for its connectors. */
  private waited: Harness.AgentSession | null = null
  private endWait = (): void => {}
  private readonly documents = new Map<number, (result: DocumentRead) => void>()
  private documentCount = 0
  private lastShown: { path: string; shown: string } | null = null
  /** What the connectors reported, newest last. */
  private notices: string[] = []

  constructor(
    private readonly space: AgentSpace,
    private readonly send: (message: FromAgent) => void,
    private readonly connectorWaitMs = CONNECTOR_WAIT_MS,
  ) {
    this.grants = new Set(space.allowed)
    this.late = new Set(space.late)
    this.lateTold = [...this.late].join()
    this.guard = new FolderGuard(space.folder, [space.temp, space.output])
    this.sandbox =
      process.platform === 'darwin'
        ? {
            folder: this.guard.root,
            temp: space.temp,
            cache: space.cache,
            output: space.output,
            home: process.env.HOME ?? '/var/empty',
            systemTemp: space.systemTemp,
          }
        : null
  }

  prompt(prompt: AgentPrompt): Promise<void> {
    this.replied = this.write(prompt)
    return this.replied
  }

  private async write(prompt: AgentPrompt): Promise<void> {
    const emit = (event: Parameters<ConstructorParameters<typeof Transcript>[0]>[0]) =>
      this.send({ type: 'event', event: { streamId: prompt.streamId, ...event } })
    const reply: Reply = {
      prompt,
      transcript: new Transcript(
        emit,
        (path) => this.shown(path),
        (name, input) => this.connectorTool(name, input),
        this.sandbox !== null,
      ),
      changes: new ReplyChanges(
        this.guard.root,
        join(this.space.changes, prompt.messageId),
        (path, before, after) => this.harness?.generateUnifiedPatch(path, before, after) ?? '',
      ),
      meter: new Meter(),
      stopped: false,
      failure: null,
      finishReason: null,
      questions: new Map(),
    }
    // From here on it can be stopped, though loading the harness takes a moment.
    this.reply = reply
    let leaf: string | null = null
    try {
      const session = await this.sessionFor(await this.loadHarness(), prompt)
      await this.connectorsReady(session)
      if (!reply.stopped) {
        await session.prompt(withNews(prompt.text, prompt.history), {
          expandPromptTemplates: false,
          images: prompt.images.flatMap(toImage),
        })
        await session.waitForIdle()
      }
      leaf = session.sessionManager.getLeafId()
      this.noteJoined()
    } catch (error) {
      reply.failure ??= describe(error)
      leaf = this.session?.sessionManager.getLeafId() ?? null
    }
    this.reply = null
    if (reply.stopped || reply.failure) reply.transcript.stopped()
    const { changedFiles, partial } = await reply.changes.summary()
    await reply.changes.finish().catch(() => {})
    emit({
      type: 'agent-result',
      result: { leaf, changedFiles, ...(partial ? { partial: true } : {}) },
    })
    if (reply.failure && !reply.stopped) {
      emit({ type: 'error', error: { message: reply.failure } })
      return
    }
    emit({
      type: 'done',
      ...(reply.stopped ? { stopped: true } : {}),
      finishReason: reply.stopped ? null : reply.finishReason,
      stats: reply.meter.stats(),
    })
  }

  answer(stepId: string, answer: AgentAnswer): void {
    this.reply?.questions.get(stepId)?.(answer)
  }

  stop(): void {
    const { reply } = this
    if (!reply) return
    reply.stopped = true
    this.endWait()
    for (const answer of reply.questions.values()) answer('no')
    void this.session?.abort()
  }

  documentRead(id: number, result: DocumentRead): void {
    this.documents.get(id)?.(result)
    this.documents.delete(id)
  }

  /** What the engine says it is doing while nothing of the reply arrives. */
  progress(progress: Progress): void {
    const { reply } = this
    if (!reply || reply.stopped) return
    this.send({ type: 'event', event: { streamId: reply.prompt.streamId, ...progress } })
  }

  /** Connects to a connector on its own, to see whether it works and what it offers. */
  async check(name: string, signIn: boolean): Promise<ConnectorCheck> {
    const harness = await this.loadHarness()
    const session = await this.createSession(
      harness,
      harness.SessionManager.inMemory(this.guard.root),
      null,
    )
    try {
      if (signIn) await session.prompt(`/mcp login ${name}`)
      else await this.connectorsReady(session)
      const prefix = `${CONNECTOR_PREFIX}${name}__`
      const tools = this.connectorTools()
        .filter((tool) => tool.name.startsWith(prefix))
        .map((tool) => tool.name.slice(prefix.length))
      if (tools.length > 0) return { state: 'connected', tools }
      this.notices = []
      await session.prompt('/mcp')
      const report = this.notices.join('\n')
      if (/needs sign-in/.test(report)) return { state: 'sign-in' }
      if (/connected/.test(report) && !/disconnected|failed/.test(report)) {
        return { state: 'connected', tools: [] }
      }
      return { state: 'failed', reason: report.replace(/^.*?: /, '').slice(0, 500) }
    } finally {
      session.dispose()
    }
  }

  /** Ends the reply with its commands, once it has reported them, and closes connectors. */
  async dispose(): Promise<void> {
    this.stop()
    await this.replied.catch(() => {})
    const { session } = this
    this.session = null
    await session?.abort()
    session?.dispose()
  }

  // --- The session ------------------------------------------------------------

  private async loadHarness(): Promise<typeof Harness> {
    if (!this.harness) {
      const { temp, cache, output, home, outside } = this.space
      for (const folder of [temp, cache, output, home, join(outside, 'temp')]) {
        mkdirSync(folder, { recursive: true })
      }
      // The harness reads who it is from a package.json, and its files from the
      // folder an environment variable named after it gives.
      writeFileSync(
        join(this.space.home, 'package.json'),
        JSON.stringify({
          version: '1.0.0',
          piConfig: { name: APP, configDir: '.monstarx-studio' },
        }),
      )
      process.env.PI_PACKAGE_DIR = this.space.home
      process.env[`${APP.toUpperCase()}_CODING_AGENT_DIR`] = this.space.home
      // Its own switch for making no requests of its own, such as looking for updates.
      process.env.PI_OFFLINE = '1'
      this.harness = (await import(
        /* @vite-ignore */ pathToFileURL(this.space.harness).href
      )) as typeof Harness
    }
    return this.harness
  }

  /** The session to go on in: the open one when the conversation simply continues, or a new one. */
  private async sessionFor(
    harness: typeof Harness,
    prompt: AgentPrompt,
  ): Promise<Harness.AgentSession> {
    this.route = prompt.route
    const { baseUrl, modelId, apiKey, headers, contextLength, replyLength, images } = prompt.route
    const route = JSON.stringify([
      baseUrl,
      modelId,
      apiKey,
      headers,
      contextLength,
      replyLength,
      images,
      prompt.systemPrompt,
      prompt.mode,
    ])
    const last = prompt.history.at(-1)
    const continues =
      last === undefined
        ? this.session?.sessionManager.getLeafId() == null
        : last.leaf != null && last.leaf === this.session?.sessionManager.getLeafId()
    if (this.session && continues && route === this.sessionRoute) return this.session

    this.session?.dispose()
    this.session = null
    const manager = this.openRecord(harness, prompt)
    this.session = await this.createSession(harness, manager, prompt)
    this.sessionRoute = route
    return this.session
  }

  /**
   * The chat's record, wound back to the last reply it has of this
   * conversation. Messages it does not have, from before the chat had a
   * folder or lost with the record, are added as plain text.
   */
  private openRecord(harness: typeof Harness, prompt: AgentPrompt): Harness.SessionManager {
    const { session: file } = this.space
    const folder = dirname(file)
    mkdirSync(folder, { recursive: true })
    const manager = harness.SessionManager.open(file, folder, this.guard.root)
    const { history } = prompt
    const known = history.findLastIndex(
      (entry) => typeof entry.leaf === 'string' && manager.getEntry(entry.leaf) !== undefined,
    )
    const leaf = history[known]?.leaf
    if (leaf) manager.branch(leaf)
    else manager.resetLeaf()
    for (const entry of history.slice(known + 1)) addMessage(manager, entry, prompt.route.modelId)
    return manager
  }

  private async createSession(
    harness: typeof Harness,
    manager: Harness.SessionManager,
    prompt: AgentPrompt | null,
  ): Promise<Harness.AgentSession> {
    const { space, guard } = this
    const route = prompt?.route ?? null
    const contextLength = route?.contextLength ?? 32_768
    const full = await commandEnvironment(join(space.outside, 'temp'), null)
    const environment = {
      full,
      inside: this.sandbox ? await commandEnvironment(space.temp, space.cache) : full,
    }
    // Connectors that are programs start from this process, and need the user's PATH too.
    process.env.PATH = full.PATH

    const settings = harness.SettingsManager.inMemory({
      compaction: {
        enabled: true,
        // Room for a reply, and what is kept word for word, both in step with the context.
        reserveTokens: Math.floor(contextLength / 4),
        keepRecentTokens: Math.floor(contextLength / 4),
      },
      retry: { enabled: true, maxRetries: 2 },
      // A local model may think for a long time before it says anything.
      httpIdleTimeoutMs: 0,
      cacheWarming: 'off',
    } as Parameters<typeof harness.SettingsManager.inMemory>[0])
    // A folder can bring settings of its own, which start programs. Only its notes and skills are used.
    settings.setProjectTrusted(false)

    const loader = new harness.DefaultResourceLoader({
      cwd: guard.root,
      agentDir: space.home,
      settingsManager: settings,
      noExtensions: true,
      noPromptTemplates: true,
      noThemes: true,
      noSkills: true,
      additionalSkillPaths: ['.agents/skills', '.claude/skills']
        .map((path) => join(guard.root, path))
        .filter((path) => existsSync(path)),
      skillsOverride: ({ skills, diagnostics }) => ({
        skills: skills.filter((skill) => this.isInFolder(skill.filePath)),
        diagnostics,
      }),
      systemPrompt: agentPrompt({
        folder: guard.root,
        mode: prompt?.mode ?? 'ask',
        shell: process.platform === 'win32' ? 'powershell' : 'bash',
        sandboxed: this.sandbox !== null,
        now: new Date(),
        own: prompt?.systemPrompt ?? '',
      }),
      // The project's own notes for agents, but not those of folders around it.
      agentsFilesOverride: ({ agentsFiles }) => ({
        agentsFiles: agentsFiles.filter((file) => this.isInFolder(file.path)),
      }),
      extensionFactories: [
        (pi) => this.extend(pi),
        ...(space.connectors.some((connector) => !connector.direct)
          ? [harness.createToolSearchExtension()]
          : []),
        ...(space.connectors.length > 0
          ? [
              harness.createMcpExtension({
                credentials: this.credentials(),
                logPath: join(space.home, 'connectors.log'),
                startupWaitMs: 0, // `connectorsReady` has waited
                openUrl: (url) => this.send({ type: 'open-url', url }),
              }),
            ]
          : []),
      ],
    })
    await loader.reload()

    const runtime = await harness.ModelRuntime.create({
      authPath: join(space.home, 'auth.json'),
      modelsPath: null,
      refreshOnCreate: false,
    })
    runtime.registerProvider(PROVIDER, {
      baseUrl: route?.baseUrl ?? 'http://127.0.0.1:9/v1',
      apiKey: 'none',
      api: 'openai-completions',
      headers: literals(route?.headers ?? {}),
      models: [
        {
          id: route?.modelId ?? 'none',
          name: route?.name ?? 'none',
          reasoning: true,
          input: route?.images ? ['text', 'image'] : ['text'],
          cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
          contextWindow: contextLength,
          maxTokens: route?.replyLength ?? 1024,
          compat: {
            supportsStore: false,
            supportsDeveloperRole: false,
            supportsReasoningEffort: false,
            maxTokensField: 'max_tokens',
          },
        },
      ],
    })
    // Not as part of the provider, where a key with a `$` or `!` in it would be interpreted.
    if (route?.apiKey) await runtime.setRuntimeApiKey(PROVIDER, route.apiKey)
    const model = runtime.getModel(PROVIDER, route?.modelId ?? 'none')
    if (!model) throw new Error('The model could not be set up for the agent.')

    const tools = createTools(harness, {
      guard,
      changes: () => {
        if (!this.reply) throw new Error('The reply has ended.')
        return this.reply.changes
      },
      allow: (action, changes) => this.allow(action, changes),
      changed: (changes) => this.reply?.transcript.changed(changes),
      readDocument: (name, data) =>
        new Promise((resolve) => {
          this.documentCount += 1
          this.documents.set(this.documentCount, resolve)
          this.send({ type: 'read-document', id: this.documentCount, name, data })
        }),
      environment,
      sandbox: this.sandbox,
    })
    const { session } = await harness.createAgentSession({
      cwd: guard.root,
      agentDir: space.home,
      model,
      thinkingLevel: 'medium',
      modelRuntime: runtime,
      resourceLoader: loader,
      settingsManager: settings,
      sessionManager: manager,
      noTools: 'builtin',
      customTools: tools,
    })
    // One step at a time: each is asked about, noted and undone on its own.
    session.agent.toolExecution = 'sequential'
    session.subscribe((event) => this.onEvent(event))
    this.notices = []
    await session.bindExtensions({
      mode: 'rpc',
      uiContext: this.uiContext(),
      onError: (error) => this.notices.push(String(asRecord(error).error ?? error)),
    })
    return session
  }

  /** Whether a file is in the folder, and not only a link there that leads out of it. */
  private isInFolder(path: string): boolean {
    try {
      return isWithin(this.guard.root, realpathSync.native(path))
    } catch {
      return false
    }
  }

  /** The app's part in the harness: its connectors, its rules for them, and the request's fields. */
  private extend(pi: Harness.ExtensionAPI): void {
    this.connect = (connector) => {
      const { target, secrets, direct } = connector
      const exposure = direct ? 'direct' : 'deferred'
      try {
        pi.registerMcpServer(
          connector.name,
          target.type === 'web'
            ? {
                url: target.url,
                headers: literals(secrets),
                exposure,
                oauth: { clientName: APP },
              }
            : {
                command: target.command,
                args: target.args,
                // Not in the chat's folder: a program such as `npx` would start what it finds there.
                cwd: this.space.outside,
                env: literals({ ...this.outsideTemp(), ...secrets }),
                exposure,
              },
        )
      } catch (error) {
        this.notices.push(describe(error))
      }
      this.given.add(connector.id)
    }
    this.disconnect = (name) => pi.unregisterMcpServer(name)
    this.connectorTools = () => pi.getAllTools()
    this.given.clear()
    for (const connector of this.space.connectors) {
      // The others are waited for as one, so these come after that; see `connectorsReady`.
      if (!this.late.has(connector.id)) this.connect(connector)
    }
    pi.on('before_provider_request', (event) => {
      const { reasoning: _a, reasoning_effort: _b, ...payload } = asRecord(event.payload)
      return { ...payload, ...this.route?.body }
    })
    // By default it introduces itself to some services; the app does not.
    pi.on('before_provider_headers', ({ headers }) => {
      for (const name of ['HTTP-Referer', 'X-OpenRouter-Title', 'X-OpenRouter-Categories']) {
        headers[name] = null
      }
    })
    // The engine's words for a full conversation, marked so that the harness
    // shortens the conversation and tries again.
    pi.on('message_end', ({ message }) => {
      if (message.role !== 'assistant' || !message.errorMessage) return undefined
      if (!CONTEXT_FULL.test(message.errorMessage)) return undefined
      return { message: { ...message, errorMessage: FULL_MARK + message.errorMessage } }
    })
    pi.on('tool_call', async ({ toolName, input }) => {
      this.reply?.transcript.given(input)
      if (REACHES_ALL.has(toolName)) this.dropLate()
      if (OWN_TOOLS.has(toolName)) return undefined // these ask for themselves
      if (LISTS.has(toolName)) return undefined
      // One tool reads what any of the connectors has.
      const tool = toolName === READ ? `${toolName} ${asRecord(input).server}` : toolName
      try {
        await this.allow({ type: 'connector', tool })
        return undefined
      } catch (error) {
        return { block: true, reason: describe(error) }
      }
    })
  }

  /** Where programs outside the sandbox keep temporary files, which no command in it can touch. */
  private outsideTemp(): Record<string, string> {
    const temp = join(this.space.outside, 'temp')
    return { TMPDIR: temp, TEMP: temp, TMP: temp }
  }

  /**
   * Waits a while for connectors to connect, once in a session. Those that
   * take longer join in later, and are not waited for again.
   */
  private async connectorsReady(session: Harness.AgentSession): Promise<void> {
    const { connectors } = this.space
    if (connectors.length === 0) return
    if (this.waited !== session) {
      let timer: ReturnType<typeof setTimeout> | undefined
      const end = await Promise.race([
        // The command lists every connector once each has connected or failed.
        session.prompt('/mcp').then(() => 'ready'),
        new Promise((resolve) => {
          timer = setTimeout(() => resolve('late'), this.connectorWaitMs)
          this.endWait = () => resolve('stopped')
        }),
      ])
      clearTimeout(timer)
      if (end === 'stopped') return
      this.waited = session
      if (end === 'late') for (const { id } of connectors) this.late.add(id)
    }
    this.noteJoined()
    for (const each of connectors) if (!this.given.has(each.id)) this.connect(each)
  }

  /** Forgets that connectors were late once they are there, and tells the app core what changed. */
  private noteJoined(): void {
    for (const each of this.space.connectors) if (this.hasTools(each)) this.late.delete(each.id)
    const late = [...this.late]
    if (late.join() === this.lateTold) return
    this.lateTold = late.join()
    this.send({ type: 'late', connectors: late })
  }

  private hasTools({ name }: ConnectorLaunch): boolean {
    return this.connectorTools().some((tool) =>
      tool.name.startsWith(`${CONNECTOR_PREFIX}${name}__`),
    )
  }

  /** Goes on without the connectors that are still not there. The next message tries them again. */
  private dropLate(): void {
    for (const connector of this.space.connectors) {
      const { id, name } = connector
      if (!this.late.has(id) || !this.given.has(id) || this.hasTools(connector)) continue
      this.given.delete(id)
      this.disconnect(name)
    }
  }

  /** Sign-ins to connectors, which the app core keeps encrypted. */
  private credentials(): NonNullable<
    NonNullable<Parameters<typeof Harness.createMcpExtension>[0]>['credentials']
  > {
    const read = (): Record<string, unknown> => {
      try {
        return asRecord(JSON.parse(this.space.signIns || '{}'))
      } catch {
        return {}
      }
    }
    // Only the one that changed is reported: other processes may have changed others meanwhile.
    const write = (id: string, state: unknown) => {
      this.space.signIns = JSON.stringify({ ...read(), [id]: state })
      this.send({ type: 'sign-in', key: id, state: state === undefined ? null : state })
    }
    // By the connector's id, so that a new name keeps the sign-in.
    const key = (name: string, url: string) => {
      const id = this.space.connectors.find((each) => each.name === name)?.id ?? name
      return `${id}|${new URL(url).href}`
    }
    return {
      forServer: (name: string, url: string) => ({
        load: () => read()[key(name, url)],
        save: (state: unknown) => write(key(name, url), state),
        withRefreshLock: <T>(run: () => Promise<T>) => run(),
      }),
      tokens: (name: string, url: string) => asRecord(read()[key(name, url)]).tokens,
      remove: (name: string, url: string) => {
        const known = read()[key(name, url)] !== undefined
        if (known) write(key(name, url), undefined)
        return known
      },
    } as unknown as NonNullable<
      NonNullable<Parameters<typeof Harness.createMcpExtension>[0]>['credentials']
    >
  }

  /** The harness's own messages. The app has no terminal to show them in, so it only notes them. */
  private uiContext(): Harness.ExtensionUIContext {
    const known: Record<string, unknown> = {
      notify: (message: string) => this.notices.push(message),
      select: async () => undefined,
      confirm: async () => false,
      // Asked during a sign-in, where the browser's answer usually comes first.
      input: (_title: string, _hint: string, options?: { signal?: AbortSignal }) =>
        new Promise((resolve) => {
          options?.signal?.addEventListener('abort', () => resolve(undefined), { once: true })
        }),
    }
    return new Proxy(known, {
      get: (target, name) => target[String(name)] ?? (() => undefined),
    }) as unknown as Harness.ExtensionUIContext
  }

  // --- Asking -----------------------------------------------------------------

  /** Asks about the step being run when that is needed, and tells whether it was. */
  private async allow(action: Action, changes: FileChange[] = []): Promise<boolean> {
    const { reply } = this
    if (!reply || reply.stopped) throw new Error('The reply was stopped.')
    const grant = grantFor(action)
    const asks = asksFirst(action, reply.prompt.mode) && !this.grants.has(grant)
    if (asks) {
      const id = reply.transcript.asking(changes, warningOf(action))
      this.send({ type: 'asking' })
      const answer = await new Promise<AgentAnswer>((resolve) => {
        reply.questions.set(id, resolve)
      })
      reply.questions.delete(id)
      if (reply.stopped) throw new Error('The reply was stopped.')
      if (answer === 'no') {
        reply.transcript.refused()
        throw new Error(
          'The user did not allow this. Do not try to do it another way. Go on without it, or ask what they would like instead.',
        )
      }
      if (answer === 'always') {
        this.grants.add(grant)
        this.send({ type: 'allowed', grant })
      }
    }
    reply.transcript.running()
    return asks
  }

  // --- Reporting --------------------------------------------------------------

  private onEvent(event: Harness.AgentSessionEvent): void {
    const { reply } = this
    if (!reply) return
    const { transcript, meter } = reply
    switch (event.type) {
      case 'turn_start':
        meter.turnStarted()
        transcript.messageStarts()
        // It was stopped before there was anything to stop.
        if (reply.stopped) void this.session?.abort()
        return
      case 'message_update': {
        const update = event.assistantMessageEvent
        if (update.type === 'text_delta') {
          meter.token()
          transcript.write(update.delta, '')
        } else if (update.type === 'thinking_delta') {
          meter.token()
          transcript.write('', update.delta)
        } else if (
          update.type === 'toolcall_start' ||
          update.type === 'toolcall_delta' ||
          update.type === 'toolcall_end'
        ) {
          meter.token()
          const call = update.partial.content[update.contentIndex]
          if (call?.type === 'toolCall' && call.name) {
            transcript.writes(update.contentIndex, call.id, call.name, call.arguments)
          }
        }
        return
      }
      case 'message_end': {
        const { message } = event
        if (message.role !== 'assistant') return
        meter.turnEnded(message.usage)
        if (message.stopReason === 'error') {
          reply.failure = plainReason(message.errorMessage ?? 'The model stopped with an error.')
        } else if (message.stopReason !== 'aborted') {
          reply.failure = null
          reply.finishReason = message.stopReason === 'length' ? 'length' : 'stop'
        }
        return
      }
      case 'tool_execution_start':
        transcript.starts(event.toolCallId, event.toolName, event.args)
        if (!ASKS_OR_RUNS.has(event.toolName)) transcript.running()
        return
      case 'tool_execution_update':
        transcript.output(resultText(event.partialResult))
        return
      case 'tool_execution_end':
        transcript.finished(
          resultText(event.result),
          !event.isError ? 'done' : reply.stopped ? 'stopped' : 'failed',
        )
        return
      case 'compaction_end':
        if (event.result) transcript.compacted()
        else if (event.errorMessage) reply.failure ??= event.errorMessage
        return
      case 'auto_retry_start':
        transcript.dropMessage()
        return
      default:
    }
  }

  private connectorTool(name: string, input: Record<string, unknown>): ConnectorTool | null {
    if (LISTS.has(name) || name === READ) {
      const from = this.space.connectors.find((each) => each.name === input.server)
      return { connector: from?.title ?? '', tool: name }
    }
    const match = /^mcp__(.+?)__(.+)$/.exec(name)
    if (!match) return null
    const [, namespace = '', tool = ''] = match
    const connector = this.space.connectors.find((each) => each.name === namespace)
    return { connector: connector?.title ?? namespace, tool }
  }

  /** A path as the chat shows it. Asked for again with every part of a step the model writes. */
  private shown(path: string): string {
    if (this.lastShown?.path !== path) {
      let shown = path
      try {
        shown = this.guard.show(this.guard.toRead(path))
      } catch {
        // Outside the folder, or not whole yet.
      }
      this.lastShown = { path, shown }
    }
    return this.lastShown.shown
  }
}

/** The app's tools, by the names in tools.ts, which decide for themselves when to ask. */
const OWN_TOOLS = new Set([
  'read',
  'list_files',
  'search_files',
  'edit',
  'write',
  'move_file',
  'create_folder',
  'delete_file',
  'calculate',
  'add_up',
  'bash',
  'powershell',
  'tool_search',
])
/** Those whose step shows as running only once they are allowed to. */
const ASKS_OR_RUNS = new Set(['edit', 'write', 'move_file', 'delete_file', 'bash', 'powershell'])

/** The harness fills in `$NAME` and runs `!command` in what it is given, so neither may be left in. */
function literals(values: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [
      name,
      value.replaceAll('$', '$$$$').replace(/^!/, '$!'),
    ]),
  )
}

function resultText(result: unknown): string {
  const { content } = asRecord(result)
  if (!Array.isArray(content)) return ''
  return content
    .map((part) => asRecord(part))
    .flatMap((part) => (part.type === 'text' && typeof part.text === 'string' ? [part.text] : []))
    .join('\n')
}

/** `data:image/png;base64,…` as the harness takes a picture. */
function toImage(url: string): { type: 'image'; mimeType: string; data: string }[] {
  const match = /^data:(image\/[a-z+.-]+);base64,(.+)$/s.exec(url)
  return match ? [{ type: 'image', mimeType: match[1] ?? '', data: match[2] ?? '' }] : []
}

function addMessage(
  manager: Harness.SessionManager,
  entry: AgentHistoryEntry,
  model: string,
): void {
  if (!entry.content.trim()) return
  const content = [{ type: 'text' as const, text: entry.content }]
  const timestamp = Date.now()
  if (entry.role === 'user') {
    manager.appendMessage({ role: 'user', content, timestamp })
    return
  }
  manager.appendMessage({
    role: 'assistant',
    content,
    api: 'openai-completions',
    provider: PROVIDER,
    model,
    usage: {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
      totalTokens: 0,
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
    },
    stopReason: 'stop',
    timestamp,
  })
}

/** What a server said went wrong, out of the harness's `400: {"message":"…"}`. */
export function plainReason(reason: string): string {
  const text = reason.replace(FULL_MARK, '').trim()
  const [, body = text] = /^(?:Error: )?\d{3}:? +(.+)$/s.exec(text) ?? []
  try {
    const parsed = asRecord(JSON.parse(body))
    const said = parsed.message ?? asRecord(parsed.error).message ?? parsed.error ?? parsed.detail
    if (typeof said === 'string' && said.trim()) return said.trim()
  } catch {
    // Not JSON, so it is the reason itself.
  }
  return body
}

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

interface TurnUsage {
  input: number
  output: number
  cacheRead: number
  cost: { total: number; totalFromProvider?: boolean }
}

/** Adds up the turns of a reply into the figures shown under it. */
class Meter {
  private startedAt = performance.now()
  private firstTokenAt: number | null = null
  private turnFirst: number | null = null
  private turnLast = 0
  private promptTokens: number | null = null
  private cachedTokens = 0
  private replyTokens = 0
  private timedTokens = 0
  private seconds = 0
  private cost: number | null = null

  turnStarted(): void {
    this.turnFirst = null
  }

  token(): void {
    this.turnLast = performance.now()
    this.firstTokenAt ??= this.turnLast
    this.turnFirst ??= this.turnLast
  }

  turnEnded(usage: TurnUsage): void {
    // Only what the service itself said it cost.
    if (usage.cost.totalFromProvider) this.cost = (this.cost ?? 0) + usage.cost.total
    if (usage.input + usage.cacheRead > 0) {
      // The size of the conversation now, not the sum of every turn's reading of it.
      this.promptTokens = usage.input + usage.cacheRead
      this.cachedTokens = usage.cacheRead
    }
    this.replyTokens += usage.output
    if (this.turnFirst !== null && this.turnLast > this.turnFirst && usage.output > 1) {
      this.timedTokens += usage.output - 1
      this.seconds += (this.turnLast - this.turnFirst) / 1000
    }
  }

  stats(): ReplyStats | null {
    if (this.firstTokenAt === null) return null
    return {
      ...(this.cost === null ? {} : { costUsd: this.cost }),
      promptTokens: this.promptTokens,
      cachedTokens: this.cachedTokens,
      replyTokens: this.replyTokens,
      secondsToFirstToken: (this.firstTokenAt - this.startedAt) / 1000,
      tokensPerSecond: this.seconds > 0 ? this.timedTokens / this.seconds : null,
    }
  }
}
