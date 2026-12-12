import { formatCount, formatUsd } from '@shared/format'
import { t } from '@shared/i18n'
import { describeTarget } from '@shared/models'
import type { OpenRouterModel } from '@shared/types'
import { Check, Cloud, Columns2, ExternalLink, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  connectOpenRouter,
  disconnectOpenRouter,
  errorMessage,
  newRouterChat,
  setRouterOpen,
  useStudio,
} from '../state/store'
import { Button, Dialog, Spinner } from './ui'

const close = () => setRouterOpen(false)
const field =
  'h-9 w-full rounded-lg border border-edge bg-ground px-3 text-[14px] outline-none focus:border-faint'

export function OpenRouterDialog() {
  const open = useStudio((state) => state.routerOpen)
  const connected = useStudio((state) => state.routerConnected)
  if (!open) return null
  return connected ? <ModelPicker /> : <KeyForm />
}

function KeyForm() {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    input.current?.focus()
  }, [])
  const [key, setKey] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function connect() {
    if (busy || !key.trim()) return
    setBusy(true)
    setError('')
    try {
      await connectOpenRouter(key)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <Dialog title="OpenRouter" onClose={close}>
      <form
        className="space-y-4 p-5"
        onSubmit={(e) => {
          e.preventDefault()
          void connect()
        }}
      >
        <div>
          <label className="mb-2 block font-medium" htmlFor="router-key">
            {t('router.needKey')}
          </label>
          <input
            ref={input}
            id="router-key"
            className={field}
            type="password"
            autoComplete="off"
            spellCheck={false}
            placeholder="sk-or-…"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
        </div>
        <p className="text-[13px] leading-relaxed text-soft">{t('router.notice')}</p>
        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between">
          <a
            className="flex items-center gap-1.5 text-soft underline hover:text-ink"
            href="https://openrouter.ai/settings/keys"
            target="_blank"
            rel="noreferrer"
          >
            {t('router.getKey')} <ExternalLink size={13} />
          </a>
          <Button type="submit" variant="primary" disabled={busy || !key.trim()}>
            {busy && <Spinner />}
            {t('connect.connect')}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}

function ModelPicker() {
  const searchField = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLDivElement>(null)
  useEffect(() => {
    searchField.current?.focus()
  }, [])
  const engine = useStudio((state) => state.engine)
  const localName =
    engine.phase === 'ready' && !engine.target.model.remote ? describeTarget(engine.target) : null
  const [models, setModels] = useState<OpenRouterModel[]>([])
  const [query, setQuery] = useState('')
  const [freeOnly, setFreeOnly] = useState(false)
  const [chosen, setChosen] = useState<string | null>(null)
  const [compare, setCompare] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  // biome-ignore lint/correctness/useExhaustiveDependencies: Retry starts a fresh catalogue request.
  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    void window.studio.openRouter
      .models()
      .then((rows) => {
        if (active) setModels(rows)
      })
      .catch((err) => {
        if (active) setError(errorMessage(err))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [revision])
  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/)
    return models.filter(
      (m) =>
        (!freeOnly || m.free) &&
        terms.every((term) => `${m.name} ${m.id}`.toLowerCase().includes(term)),
    )
  }, [models, query, freeOnly])
  const selected = filtered.find((m) => m.id === chosen)
  function focusModel(index: number): void {
    const model = filtered[index]
    if (!model) return
    setChosen(model.id)
    results.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]')[index]?.focus()
  }
  const paired = !!localName && compare
  return (
    <Dialog
      title="OpenRouter"
      onClose={close}
      header={
        <Button
          variant="ghost"
          onClick={() => void disconnectOpenRouter().catch((err) => setError(errorMessage(err)))}
        >
          {t('chooser.disconnect')}
        </Button>
      }
      footer={
        <>
          <span className="min-w-0 flex-1 truncate text-soft">{selected?.name}</span>
          <Button
            variant="primary"
            disabled={!selected || loading}
            onClick={() => selected && newRouterChat(selected, paired)}
          >
            {paired ? <Columns2 size={14} /> : <Cloud size={14} />}
            {paired ? t('router.compare') : t('sidebar.newChat')}
          </Button>
        </>
      }
    >
      <div className="space-y-3 p-5">
        <div className="flex items-center gap-2">
          <label className="relative min-w-0 flex-1">
            <Search size={15} className="absolute start-3 top-2.5 text-faint" />
            <input
              className={`${field} ps-9`}
              ref={searchField}
              type="search"
              aria-label={t('router.search')}
              placeholder={t('router.search')}
              value={query}
              onKeyDown={(e) => {
                if (
                  (e.key === 'ArrowDown' || e.key === 'Enter') &&
                  !e.nativeEvent.isComposing &&
                  filtered.length
                ) {
                  e.preventDefault()
                  focusModel(0)
                }
              }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-soft">
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={(e) => setFreeOnly(e.target.checked)}
            />
            {t('router.free')}
          </label>
        </div>
        <div
          className="max-h-[38vh] min-h-24 overflow-y-auto rounded-lg border border-edge"
          ref={results}
          role="radiogroup"
          aria-label={t('chooser.title')}
          aria-busy={loading}
        >
          {loading ? (
            <div className="flex justify-center p-4">
              <Spinner />
            </div>
          ) : error ? (
            <div className="space-y-2 p-3">
              <p role="alert" className="text-danger">
                {error}
              </p>
              <Button onClick={() => setRevision((n) => n + 1)}>{t('download.retry')}</Button>
            </div>
          ) : filtered.length === 0 ? (
            <p className="p-3 text-soft">{t('router.noMatches')}</p>
          ) : (
            filtered.map((m) => (
              <label
                key={m.id}
                className="relative flex w-full cursor-pointer items-center gap-2 border-edge border-b px-3 py-2.5 text-start last:border-0 hover:bg-hover has-checked:bg-hover has-focus-visible:ring-1 has-focus-visible:ring-inset"
              >
                <input
                  type="radio"
                  name="openrouter-model"
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                  value={m.id}
                  checked={selected?.id === m.id}
                  onChange={() => setChosen(m.id)}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-ink">{m.name}</span>
                  <span dir="ltr" className="block truncate text-[12px] text-soft">
                    {m.id}
                  </span>
                  <span className="mt-1 block text-[12px] text-soft">
                    {m.contextWindow !== null &&
                      `${t('router.context', { count: formatCount(m.contextWindow) })} · `}
                    {m.free
                      ? t('router.free')
                      : t('router.rates', {
                          input: m.inputPrice === null ? '—' : formatUsd(m.inputPrice),
                          output: m.outputPrice === null ? '—' : formatUsd(m.outputPrice),
                        })}
                  </span>
                </span>
                {selected?.id === m.id && <Check size={16} />}
              </label>
            ))
          )}
        </div>
        <label className="flex items-center gap-3 rounded-lg border border-edge p-3 has-disabled:opacity-60">
          <Columns2 size={18} />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{t('router.compare')}</span>
            <span className="block truncate text-[12px] text-soft">
              {localName ?? t('router.chooseLocal')}
            </span>
          </span>
          <input
            type="checkbox"
            disabled={!localName}
            checked={paired}
            onChange={(e) => setCompare(e.target.checked)}
          />
        </label>
        <p className="text-[12px] leading-relaxed text-soft">{t('router.notice')}</p>
      </div>
    </Dialog>
  )
}
