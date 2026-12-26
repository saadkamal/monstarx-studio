/** Small building blocks shared across the interface. */

import { t } from '@shared/i18n'
import type { AppError } from '@shared/types'
import clsx from 'clsx'
import { Check, ChevronDown, Copy, TriangleAlert, X } from 'lucide-react'
import {
  type ButtonHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

// --- Buttons ------------------------------------------------------------------

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'md' | 'lg'
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:opacity-85 active:opacity-75',
  secondary: 'border border-edge bg-raised text-ink hover:bg-hover',
  ghost: 'text-soft hover:bg-hover hover:text-ink',
}

export function Button({ variant = 'secondary', size = 'md', className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        'no-drag inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-medium transition-[background-color,opacity,color] duration-150 disabled:pointer-events-none disabled:opacity-40',
        size === 'lg' ? 'h-10 rounded-[10px] px-4 text-[14px]' : 'h-8 rounded-lg px-3 text-[13px]',
        BUTTON_VARIANTS[variant],
        className,
      )}
      {...props}
    />
  )
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Names the button for screen readers and shows as its tooltip. */
  label: string
  ref?: Ref<HTMLButtonElement>
}

export function IconButton({ label, className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={clsx(
        'no-drag inline-flex size-7 shrink-0 items-center justify-center rounded-md text-soft transition-colors duration-150 hover:bg-hover hover:text-ink disabled:pointer-events-none disabled:opacity-40',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

/** Copies text and confirms with a check mark for a moment. */
export function CopyButton({ text, label = t('common.copy') }: { text: string; label?: string }) {
  const [copied, copy] = useCopy()
  return (
    <IconButton label={copied ? t('common.copied') : label} onClick={() => copy(text)}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </IconButton>
  )
}

const COPIED_FOR_MS = 1500

export function useCopy(): [copied: boolean, copy: (text: string) => void] {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), COPIED_FOR_MS)
    return () => clearTimeout(timer)
  }, [copied])
  const copy = (text: string) => {
    void navigator.clipboard.writeText(text).then(() => setCopied(true))
  }
  return [copied, copy]
}

// --- Status -------------------------------------------------------------------

export type Tone = 'ok' | 'warn' | 'danger' | 'idle'

const TONE_COLORS: Record<Tone, string> = {
  ok: 'bg-ok',
  warn: 'bg-warn',
  danger: 'bg-danger',
  idle: 'bg-faint',
}

export function StatusDot({ tone, pulse = false }: { tone: Tone; pulse?: boolean }) {
  return (
    <span
      aria-hidden
      className={clsx(
        'inline-block size-[7px] shrink-0 rounded-full',
        TONE_COLORS[tone],
        pulse && 'animate-pulse',
      )}
    />
  )
}

export function Spinner({ size = 14 }: { size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="inline-block shrink-0 animate-spin rounded-full border-[1.5px] border-current border-t-transparent opacity-70"
    />
  )
}

/** A bar that slides while work of unknown length is under way. */
/** A thin bar: sliding while the length of a wait is unknown, filling when `value` (0 to 1) is given. */
export function ProgressBar({ value, label }: { value?: number; label?: string } = {}) {
  if (value === undefined) {
    return (
      <div
        className="h-[3px] w-full overflow-hidden rounded-full bg-hover"
        role="progressbar"
        aria-label={label}
      >
        <div className="progress-slide h-full w-2/5 rounded-full bg-ink" />
      </div>
    )
  }
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      className="h-[3px] w-full overflow-hidden rounded-full bg-hover"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div
        className="h-full rounded-full bg-ink transition-[width] duration-300 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

/** A failure in plain words, with the technical details one click away. */
export function ErrorNote({ error, className }: { error: AppError; className?: string }) {
  const [copied, copy] = useCopy()
  return (
    <div
      role="alert"
      className={clsx(
        'flex gap-2.5 rounded-xl border border-danger/25 bg-danger/[0.06] px-3.5 py-3',
        className,
      )}
    >
      <TriangleAlert size={15} className="mt-0.5 shrink-0 text-danger" />
      <div className="selectable min-w-0 flex-1 text-[13px]">
        <p className="font-medium text-ink">{error.message}</p>
        {error.hint && <p className="mt-0.5 text-soft">{error.hint}</p>}
        {error.details && (
          <button
            type="button"
            className="mt-1.5 text-soft underline decoration-edge underline-offset-2 hover:text-ink"
            onClick={() => copy(error.details ?? '')}
          >
            {copied ? t('common.copied') : t('common.copyDetails')}
          </button>
        )}
      </div>
    </div>
  )
}

// --- Form controls ------------------------------------------------------------

interface SegmentedProps<T extends string> {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap rounded-lg bg-hover p-0.5">
      {options.map((option) => (
        // biome-ignore lint/a11y/useSemanticElements: a segmented control is a radio group drawn as buttons
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          onClick={() => onChange(option.value)}
          className={clsx(
            'h-7 flex-auto whitespace-nowrap rounded-md px-2 text-[12.5px] transition-colors duration-150',
            option.value === value
              ? 'bg-selected font-medium text-ink shadow-[0_0_0_1px_var(--edge),0_1px_2px_rgb(0_0_0/0.06)]'
              : 'text-soft hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

interface SwitchProps {
  label: string
  checked: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}

export function Switch({ label, checked, disabled = false, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={clsx(
        'flex h-[22px] w-[38px] shrink-0 items-center rounded-full p-0.5 transition-colors duration-150 disabled:opacity-40',
        checked ? 'bg-accent' : 'bg-faint/50',
      )}
    >
      <span
        className={clsx(
          'size-[18px] rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.25)] transition-transform duration-150',
          checked && 'translate-x-4 rtl:-translate-x-4',
        )}
      />
    </button>
  )
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

export function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  const fill = `${((value - min) / (max - min)) * 100}%`
  return (
    <input
      type="range"
      aria-label={label}
      className="w-full"
      style={{ '--fill': fill } as React.CSSProperties}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  )
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={clsx('relative', className)}>
      <select
        className="h-8 w-full appearance-none rounded-lg border border-edge bg-raised pe-7 ps-2.5 text-[13px] text-ink transition-colors hover:bg-hover"
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={13}
        className="pointer-events-none absolute top-1/2 end-2.5 -translate-y-1/2 text-soft"
      />
    </div>
  )
}

// --- Popover ------------------------------------------------------------------

interface PopoverProps {
  /** Renders the element that opens the popover. */
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode
  children: (close: () => void) => ReactNode
  /** Where the popover sits relative to its trigger. */
  placement?: 'above-start' | 'below-end'
  /** For the box around the trigger. */
  className?: string
}

/** A small floating panel that closes on Escape or a click outside it. */
export function Popover({ trigger, children, placement = 'above-start', className }: PopoverProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open])

  return (
    <div ref={root} className={clsx('relative', className)}>
      {trigger({ open, toggle: () => setOpen((value) => !value) })}
      {open && (
        <div
          className={clsx(
            'absolute z-30 min-w-44 animate-pop-in rounded-xl bg-raised p-1 shadow-menu',
            placement === 'above-start'
              ? 'bottom-full start-0 mb-2 origin-bottom-left'
              : 'top-full end-0 mt-2 origin-top-right',
          )}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  )
}

interface MenuItemProps {
  selected?: boolean
  onSelect: () => void
  children: ReactNode
}

export function MenuItem({ selected = false, onSelect, children }: MenuItemProps) {
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={onSelect}
      className="flex h-8 w-full items-center gap-2 rounded-lg px-2.5 text-start text-[13px] text-ink hover:bg-hover"
    >
      <span className="flex-1 truncate">{children}</span>
      {selected && <Check size={14} className="text-soft" />}
    </button>
  )
}

// --- Dialog -------------------------------------------------------------------

interface DialogProps {
  title: string
  /** Shown in the title bar, between the title and the close button. */
  header?: ReactNode
  /** Shown under the content, always in view. */
  footer?: ReactNode
  /** Leave out for a dialog that has to be answered: it then has no way to dismiss it. */
  onClose?: () => void
  children: ReactNode
}

/** A modal panel over the window. Escape, the close button or a click outside closes it. */
export function Dialog({ title, header, footer, onClose, children }: DialogProps) {
  const titleId = useId()
  const closeButton = useRef<HTMLButtonElement>(null)
  // The newest one, without taking the focus back each time what is around the dialog changes.
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close.current?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div
      className="fixed inset-0 z-40 flex animate-fade-in items-center justify-center bg-black/25 p-6 backdrop-blur-[2px]"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-full w-full max-w-[540px] animate-pop-in flex-col overflow-hidden rounded-2xl bg-raised shadow-menu"
      >
        <header className="flex h-13 shrink-0 items-center gap-3 border-edge border-b pe-3 ps-5">
          <h1 id={titleId} className="min-w-0 flex-1 truncate font-semibold text-[15px]">
            {title}
          </h1>
          {header}
          {onClose && (
            <IconButton ref={closeButton} label={t('common.close')} onClick={onClose}>
              <X size={16} />
            </IconButton>
          )}
        </header>
        <div className="overflow-y-auto">{children}</div>
        {footer && (
          <footer className="flex shrink-0 items-center gap-2 border-edge border-t px-5 py-3.5">
            {footer}
          </footer>
        )}
      </div>
    </div>
  )
}

/** Marks where the link goes in a translated sentence: a private-use character no translation contains. */
const LINK_MARK = ''

interface SentenceWithLinkProps {
  /** Builds the sentence with the link's place marked by the value it is given. */
  sentence: (mark: string) => string
  /** The link's text. */
  link: string
  /** What the link points at. Clicking runs `onClick` instead of following it. */
  href: string
  title?: string
  onClick: () => void
}

/**
 * A translated sentence with one of its values as a link. The sentence is
 * translated whole, so the link lands wherever the language puts it.
 */
export function SentenceWithLink({ sentence, link, href, title, onClick }: SentenceWithLinkProps) {
  const [before = '', after = ''] = sentence(LINK_MARK).split(LINK_MARK)
  return (
    <>
      {before}
      {/* A link rather than a button, so a long path wraps with the sentence around it. */}
      <a
        href={href}
        dir="ltr"
        title={title}
        onClick={(event) => {
          event.preventDefault()
          onClick()
        }}
        className="break-all text-soft underline decoration-edge underline-offset-2 transition-colors hover:text-ink hover:decoration-current"
      >
        {link}
      </a>
      {after}
    </>
  )
}
