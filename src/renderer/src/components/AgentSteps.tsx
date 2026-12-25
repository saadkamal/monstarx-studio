/** What an agent did in a reply: its steps, the ones that wait for permission, and what changed. */

import { changedFiles, revealHidden } from '@shared/agent'
import { formatCount, formatSeconds } from '@shared/format'
import { t } from '@shared/i18n'
import type { AgentAnswer, AgentItem, AgentStep, AssistantMessage, FileChange } from '@shared/types'
import clsx from 'clsx'
import {
  Ban,
  Calculator,
  ChevronRight,
  FileMinus,
  FilePen,
  FilePlus,
  FileText,
  Folder,
  FolderInput,
  FolderPlus,
  type LucideIcon,
  Plug,
  Search,
  Square,
  Terminal,
  Undo2,
  Wrench,
  X,
} from 'lucide-react'
import { memo, type ReactNode, useState } from 'react'
import { mayHaveMissed } from '../lib/agent'
import { answerStep, showAgentFile, undoReply } from '../state/agent'
import { Markdown } from './Markdown'
import { Button, Spinner } from './ui'

const ICONS: Record<AgentStep['step'], LucideIcon> = {
  read: FileText,
  list: Folder,
  search: Search,
  write: FilePlus,
  edit: FilePen,
  move: FolderInput,
  delete: FileMinus,
  folder: FolderPlus,
  sum: Calculator,
  command: Terminal,
  connector: Plug,
  other: Wrench,
}

/** The parts of a reply that are done or under way, in order. */
export function AgentItems({
  message,
  thinking,
}: {
  message: AssistantMessage
  /** Draws a stretch of the model's thinking. */
  thinking: (text: string, seconds: number | null) => ReactNode
}) {
  return (message.agent?.items ?? []).map((item, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: parts are only ever added at the end
    <Item key={index} item={item} messageId={message.id} thinking={thinking} />
  ))
}

function Item({
  item,
  messageId,
  thinking,
}: {
  item: AgentItem
  messageId: string
  thinking: (text: string, seconds: number | null) => ReactNode
}) {
  switch (item.kind) {
    case 'text':
      return (
        <div className="my-3 first:mt-0">
          <Markdown text={item.text} />
        </div>
      )
    case 'thinking':
      return thinking(item.text, item.seconds)
    case 'compacted':
      return (
        <p className="my-3 border-edge border-y py-1.5 text-center text-[12px] text-faint">
          {t('agent.compacted')}
        </p>
      )
    case 'step':
      return item.status === 'asking' ? (
        <Approval step={item} onAnswer={(answer) => answerStep(messageId, item.id, answer)} />
      ) : (
        <StepRow step={item} />
      )
  }
}

/** The kind of a step, before what it works on. A connector's step has the connector's name. */
function stepLabel(step: AgentStep): string {
  switch (step.step) {
    case 'read':
      return t('agent.step.read')
    case 'list':
      return t('agent.step.list')
    case 'search':
      return t('agent.step.search')
    case 'write':
      return t('agent.step.write')
    case 'edit':
      return t('agent.step.edit')
    case 'move':
      return t('agent.step.move')
    case 'delete':
      return t('agent.step.delete')
    case 'folder':
      return t('agent.step.folder')
    case 'sum':
      return t('agent.step.sum')
    case 'command':
      return t('agent.step.command')
    case 'connector':
      return step.connector || t('connectors.title')
    case 'other':
      return ''
  }
}

function statusLabel(status: AgentStep['status']): string {
  switch (status) {
    case 'preparing':
      return t('agent.status.preparing')
    case 'asking':
      return t('agent.status.asking')
    case 'running':
      return t('agent.status.running')
    case 'done':
      return t('agent.status.done')
    case 'failed':
      return t('agent.status.failed')
    case 'refused':
      return t('agent.status.refused')
    case 'stopped':
      return t('agent.status.stopped')
  }
}

/** One step on one line, opening onto what it did. */
const StepRow = memo(function StepRow({ step }: { step: AgentStep }) {
  const [open, setOpen] = useState(false)
  const Icon = ICONS[step.step]
  const label = stepLabel(step)
  const busy = step.status === 'preparing' || step.status === 'running'
  const added = sum(step.changes, 'added')
  const removed = sum(step.changes, 'removed')
  return (
    <div className="my-0.5">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-mx-1.5 flex h-7 w-[calc(100%+12px)] min-w-0 items-center gap-2 rounded-md px-1.5 text-start text-[13px] text-soft transition-colors hover:bg-hover hover:text-ink"
      >
        <Icon size={14} className="shrink-0" />
        {label && <span className="shrink-0">{label}</span>}
        <span
          dir="ltr"
          className={clsx('min-w-0 truncate font-mono text-[12px]', busy && 'shimmer')}
        >
          {step.subject.split('\n')[0]}
        </span>
        <Counts added={added} removed={removed} />
        <span className="flex-1" />
        <span className="sr-only">{statusLabel(step.status)}</span>
        <StatusMark step={step} />
        <ChevronRight
          size={13}
          className={clsx(
            'shrink-0 transition-transform duration-150',
            open ? 'rotate-90' : 'rtl:rotate-180',
          )}
        />
      </button>
      {open && (
        <div className="my-1.5 animate-fade-in space-y-2 border-edge border-s-2 ps-3.5">
          <StepDetails step={step} />
        </div>
      )}
    </div>
  )
})

function sum(changes: FileChange[], field: 'added' | 'removed'): number {
  return changes.reduce((total, change) => total + change[field], 0)
}

function StatusMark({ step }: { step: AgentStep }) {
  switch (step.status) {
    case 'preparing':
    case 'running':
      return <Spinner size={12} />
    case 'failed':
      return <X size={14} className="shrink-0 text-danger" aria-hidden />
    case 'refused':
      return <Ban size={13} className="shrink-0" aria-hidden />
    case 'stopped':
      return <Square size={10} className="shrink-0" fill="currentColor" aria-hidden />
    default:
      return step.seconds !== null && step.seconds >= 1 ? (
        <span className="shrink-0 text-[12px] text-faint tabular-nums">
          {formatSeconds(step.seconds)}
        </span>
      ) : null
  }
}

function Counts({ added, removed }: { added: number; removed: number }) {
  if (added === 0 && removed === 0) return null
  return (
    <span dir="ltr" className="shrink-0 text-[12px] tabular-nums">
      {added > 0 && <span className="text-ok">+{formatCount(added)}</span>}
      {added > 0 && removed > 0 && ' '}
      {removed > 0 && <span className="text-danger">−{formatCount(removed)}</span>}
    </span>
  )
}

function StepDetails({ step }: { step: AgentStep }) {
  // A change speaks for itself; what the tool told the model of it adds nothing.
  const changed = step.status === 'done' && step.changes.length > 0
  const written = step.step === 'command' || step.step === 'sum' || step.subject.includes('\n')
  return (
    <>
      {step.detail && step.step === 'command' && (
        <p dir="auto" className="selectable text-[13px] text-soft">
          {step.detail}
        </p>
      )}
      {written && <Code>{revealHidden(step.subject)}</Code>}
      {step.detail && step.step === 'connector' && step.detail !== '{}' && (
        <Code>{revealHidden(step.detail)}</Code>
      )}
      {step.step === 'command' && <p className="text-[12px] text-faint">{reach(step)}</p>}
      {step.changes.map((change) => (
        <Change key={`${change.kind}:${change.path}`} change={change} />
      ))}
      {step.output && (step.step === 'command' || !changed) ? (
        <Code>{step.output}</Code>
      ) : (
        step.changes.length === 0 &&
        (step.status === 'done' || step.status === 'failed') && (
          <p className="text-[12px] text-faint">{t('agent.step.noOutput')}</p>
        )
      )}
    </>
  )
}

function Code({ children }: { children: string }) {
  return (
    <pre
      dir="ltr"
      className="selectable max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-edge bg-surface px-3 py-2 font-mono text-[12px] leading-[1.55]"
    >
      {children}
    </pre>
  )
}

/** What a command can reach, in words. */
function reach(step: AgentStep): string {
  switch (step.access) {
    case 'folder':
      return t('agent.ask.reachFolder')
    case 'internet':
      return t('agent.ask.reachInternet')
    default:
      return t('agent.ask.reachAll')
  }
}

/** A changed file: its name, how much changed, and the lines. */
function Change({ change }: { change: FileChange }) {
  return (
    <div className="overflow-hidden rounded-lg border border-edge">
      <div className="flex items-center gap-2 bg-surface px-3 py-1.5">
        <span dir="ltr" className="selectable min-w-0 truncate font-mono text-[12px]">
          {revealHidden(change.from ? `${change.from} → ${change.path}` : change.path)}
        </span>
        <Counts added={change.added} removed={change.removed} />
      </div>
      {change.diff !== null
        ? change.diff !== '' && <Diff text={change.diff} />
        : change.kind !== 'moved' && (
            <p className="border-edge border-t px-3 py-1.5 text-[12px] text-faint">
              {t('agent.step.notShown')}
            </p>
          )}
    </div>
  )
}

/** Changed lines, with what was there struck in red and what is there now in green. */
function Diff({ text }: { text: string }) {
  const lines = text.split('\n')
  // Nothing is left out before a change at the top of the file.
  if (/^@@ -[01]\b/.test(lines[0] ?? '')) lines.shift()
  return (
    <pre
      dir="ltr"
      className="selectable max-h-72 overflow-auto border-edge border-t py-1 font-mono text-[12px] leading-[1.55]"
    >
      {lines.map((line, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: the lines of a diff never move
          key={index}
          className={clsx(
            'w-max min-w-full whitespace-pre px-3',
            line.startsWith('+') && 'bg-ok/10',
            line.startsWith('-') && 'bg-danger/10',
            line.startsWith('@@') && 'text-faint',
          )}
        >
          {line.startsWith('@@') ? '⋯' : revealHidden(line.replace(/\r$/, '')) || ' '}
        </div>
      ))}
    </pre>
  )
}

// --- Asking -----------------------------------------------------------------------

/** A step that waits for the user, with everything it is about to do. */
function Approval({
  step,
  onAnswer,
}: {
  step: AgentStep
  onAnswer: (answer: AgentAnswer) => void
}) {
  // The app core answers a moment later; one click is enough.
  const [answered, setAnswered] = useState(false)
  const answer = (value: AgentAnswer) => {
    setAnswered(true)
    onAnswer(value)
  }
  const Icon = ICONS[step.step]
  const title =
    step.step === 'command'
      ? t('agent.ask.command')
      : step.step === 'connector'
        ? t('agent.ask.connector', { connector: step.connector ?? '' })
        : t('agent.ask.change')
  const always =
    step.step === 'command'
      ? step.access === 'full'
        ? t('agent.ask.alwaysThis')
        : t('agent.ask.alwaysCommands')
      : step.step === 'connector'
        ? t('agent.ask.alwaysTool')
        : t('agent.ask.alwaysChanges')

  return (
    <section
      aria-label={title}
      className="my-3 animate-fade-in rounded-2xl border border-faint/60 bg-raised p-4 shadow-float"
    >
      <p role="alert" className="flex items-center gap-2 font-medium text-[14px]">
        <Icon size={15} className="shrink-0 text-soft" />
        {title}
      </p>
      <div className="mt-2.5 space-y-2">
        {step.detail && step.step === 'command' && (
          <p dir="auto" className="selectable text-[13px] text-soft">
            {revealHidden(step.detail)}
          </p>
        )}
        {(step.step === 'command' || step.changes.length === 0) && step.subject && (
          <Code>{revealHidden(step.subject)}</Code>
        )}
        {step.detail && step.step === 'connector' && step.detail !== '{}' && (
          <Code>{revealHidden(step.detail)}</Code>
        )}
        {step.changes.map((change) => (
          <Change key={`${change.kind}:${change.path}`} change={change} />
        ))}
        {step.step === 'command' && (
          <p className={clsx('text-[12.5px]', step.access === 'full' ? 'text-warn' : 'text-soft')}>
            {reach(step)}
          </p>
        )}
        {step.warning && (
          <p className="text-[12.5px] text-warn">
            {step.warning === 'hook' ? t('agent.ask.gitHook') : t('agent.undoPartial')}
          </p>
        )}
      </div>
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={answered} onClick={() => answer('once')}>
          {t('agent.ask.allow')}
        </Button>
        <Button disabled={answered} title={always} onClick={() => answer('always')}>
          {t('agent.ask.always')}
        </Button>
        <Button variant="ghost" disabled={answered} onClick={() => answer('no')}>
          {t('agent.ask.no')}
        </Button>
      </div>
    </section>
  )
}

// --- What changed -----------------------------------------------------------------

const SHOWN_FILES = 6

function shortList(files: string[]): string {
  const more = files.length - SHOWN_FILES
  return files.slice(0, SHOWN_FILES).join(', ') + (more > 0 ? ` +${more}` : '')
}

/** Under a finished reply: the files it left changed, and the way back. */
export function ChangedFiles({ message, busy }: { message: AssistantMessage; busy: boolean }) {
  const work = message.agent
  const [undoing, setUndoing] = useState(false)
  if (!work) return null
  const missed = !work.undone && mayHaveMissed(work)
  if (work.changedFiles === 0) {
    return missed ? <p className="mt-3 text-[12px] text-warn">{t('agent.undoPartial')}</p> : null
  }
  const { undone, left } = work
  const files = undone || left ? [] : changedFiles(work.items)
  const undo = () => {
    setUndoing(true)
    void undoReply(message.id).finally(() => setUndoing(false))
  }
  return (
    <div className="mt-3 flex items-start gap-3 rounded-xl border border-edge px-3.5 py-2.5 text-[13px]">
      <div className="min-w-0 flex-1">
        <p role="status" className={clsx('break-words font-medium', undone && 'text-soft')}>
          {undone
            ? t('agent.undone')
            : left
              ? t('agent.undoSkipped', { files: shortList(left) })
              : t('agent.changed', { count: formatCount(work.changedFiles) })}
        </p>
        {files.length > 0 && (
          <p className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
            {files.slice(0, SHOWN_FILES).map(({ path, deleted }) =>
              deleted ? (
                <span
                  key={path}
                  dir="ltr"
                  title={t('agent.step.delete')}
                  className="max-w-full truncate font-mono text-[12px] text-faint line-through"
                >
                  {path}
                </span>
              ) : (
                <button
                  key={path}
                  type="button"
                  dir="ltr"
                  title={t('modelReview.showInFolder')}
                  onClick={() => showAgentFile(message.id, path)}
                  className="max-w-full truncate font-mono text-[12px] text-soft underline decoration-edge underline-offset-2 hover:text-ink hover:decoration-current"
                >
                  {path}
                </button>
              ),
            )}
            {files.length > SHOWN_FILES && (
              <span className="text-[12px] text-faint">+{files.length - SHOWN_FILES}</span>
            )}
          </p>
        )}
        {missed && <p className="mt-1 text-[12px] text-warn">{t('agent.undoPartial')}</p>}
      </div>
      {!work.undone && (
        <Button disabled={busy || undoing} onClick={undo}>
          {undoing ? <Spinner size={13} /> : <Undo2 size={14} />}
          {t('agent.undo')}
        </Button>
      )}
    </div>
  )
}
