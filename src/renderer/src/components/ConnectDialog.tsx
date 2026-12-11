/**
 * Using a model on another computer: servers found on this network, or one
 * typed in by address, then a model from those it offers.
 */

import { formatTokensShort } from '@shared/format'
import { t } from '@shared/i18n'
import type { FoundServer, ServerSummary } from '@shared/types'
import { ChevronLeft, Laptop, Search, Server } from 'lucide-react'
import { type FormEvent, useEffect, useId, useState } from 'react'
import { describeServerKind } from '../lib/describe'
import {
  connectRemote,
  errorMessage,
  findServers,
  probeServer,
  setConnectOpen,
  useStudio,
} from '../state/store'
import { Button, Dialog, Spinner } from './ui'

export function ConnectDialog() {
  const open = useStudio((state) => state.connectOpen)
  return open ? <ConnectDialogBody /> : null
}

const INPUT =
  'selectable h-9 w-full rounded-lg border border-edge bg-raised px-3 text-[14px] outline-none transition-colors placeholder:text-faint focus:border-faint'

function ConnectDialogBody() {
  const [address, setAddress] = useState('')
  const [key, setKey] = useState('')
  /** What is being waited for: the server, or the model being connected to. */
  const [busy, setBusy] = useState<{ server: true } | { model: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [server, setServer] = useState<ServerSummary | null>(null)
  const close = () => setConnectOpen(false)

  const ask = async (target: string) => {
    if (!target.trim() || busy) return
    setBusy({ server: true })
    setError(null)
    try {
      setServer(await probeServer(target, key))
    } catch (problem) {
      setError(errorMessage(problem))
    } finally {
      setBusy(null)
    }
  }

  const use = async (modelId: string) => {
    if (!server || busy) return
    setBusy({ model: modelId })
    setError(null)
    try {
      await connectRemote(server.baseUrl, modelId, key)
    } catch (problem) {
      setError(errorMessage(problem))
      setBusy(null)
    }
  }

  return (
    <Dialog title={t('connect.title')} onClose={close}>
      {server ? (
        <ModelChoice
          server={server}
          connecting={busy && 'model' in busy ? busy.model : null}
          error={error}
          onBack={() => {
            setServer(null)
            setError(null)
          }}
          onUse={(modelId) => void use(modelId)}
        />
      ) : (
        <ServerChoice
          address={address}
          accessKey={key}
          asking={busy !== null}
          error={error}
          onAddress={setAddress}
          onKey={setKey}
          onAsk={(target) => {
            setAddress(target)
            void ask(target)
          }}
        />
      )}
    </Dialog>
  )
}

interface ServerChoiceProps {
  address: string
  accessKey: string
  asking: boolean
  error: string | null
  onAddress: (address: string) => void
  onKey: (key: string) => void
  onAsk: (address: string) => void
}

function ServerChoice({
  address,
  accessKey,
  asking,
  error,
  onAddress,
  onKey,
  onAsk,
}: ServerChoiceProps) {
  const addressId = useId()
  const keyId = useId()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onAsk(address)
  }

  return (
    <div className="px-5 py-4 text-[13px]">
      <p className="text-soft">{t('connect.intro')}</p>
      <FoundServers onPick={onAsk} disabled={asking} />
      <form className="mt-5 flex flex-col gap-3" onSubmit={submit}>
        <div>
          <label htmlFor={addressId} className="font-medium">
            {t('connect.address')}
          </label>
          <input
            id={addressId}
            dir="ltr"
            className={`${INPUT} mt-1.5 font-mono placeholder:font-sans`}
            placeholder={t('connect.addressPlaceholder')}
            value={address}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => onAddress(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor={keyId} className="font-medium">
            {t('connect.key')}
          </label>
          <input
            id={keyId}
            dir="ltr"
            type="password"
            className={`${INPUT} mt-1.5 font-mono placeholder:font-sans`}
            placeholder={t('connect.keyPlaceholder')}
            value={accessKey}
            autoComplete="off"
            onChange={(event) => onKey(event.target.value)}
          />
        </div>
        {error && <p className="text-danger">{error}</p>}
        <div className="flex justify-end">
          <Button type="submit" variant="primary" disabled={!address.trim() || asking}>
            {asking && <Spinner size={13} />}
            {t('connect.connect')}
          </Button>
        </div>
      </form>
    </div>
  )
}

/**
 * Servers on this network. Copies of MonstarX Studio that share a model, and
 * LM Studio and Ollama on this computer, are found when the dialog opens;
 * searching also looks at the other computers on the network.
 */
function FoundServers({
  onPick,
  disabled,
}: {
  onPick: (address: string) => void
  disabled: boolean
}) {
  const [found, setFound] = useState<FoundServer[] | null>(null)
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    let live = true
    findServers(false)
      .then((servers) => live && setFound(servers))
      .catch(() => live && setFound([]))
    return () => {
      live = false
    }
  }, [])

  const search = async () => {
    setSearching(true)
    try {
      setFound(await findServers(true))
    } catch {
      // Nothing more was found; what was found stays listed.
    } finally {
      setSearching(false)
    }
  }

  return (
    <section className="mt-4">
      <div className="flex h-8 items-center justify-between gap-3">
        <h2 className="font-medium">{t('connect.found')}</h2>
        <Button variant="ghost" disabled={searching} onClick={() => void search()}>
          {searching ? <Spinner size={13} /> : <Search size={14} />}
          {searching ? t('connect.searching') : t('connect.search')}
        </Button>
      </div>
      {found === null ? (
        <p className="flex items-center gap-2 py-2 text-soft">
          <Spinner size={13} />
          {t('connect.looking')}
        </p>
      ) : found.length === 0 ? (
        <p className="py-2 text-soft">{t('connect.nothingFound')}</p>
      ) : (
        <ul className="mt-1.5 overflow-hidden rounded-xl border border-edge">
          {found.map((server) => (
            <li key={server.address} className="border-edge border-t first:border-t-0">
              <button
                type="button"
                disabled={disabled}
                onClick={() => onPick(server.address)}
                className="flex w-full items-center gap-3 px-3.5 py-2.5 text-start transition-colors hover:bg-hover disabled:opacity-50"
              >
                {server.local ? (
                  <Laptop size={16} className="shrink-0 text-soft" />
                ) : (
                  <Server size={16} className="shrink-0 text-soft" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-[14px]">
                    {server.local ? t('connect.thisComputer') : server.name}
                  </span>
                  <span className="block truncate text-faint">
                    {describeServerKind(server.kind)} ·{' '}
                    <span dir="ltr" className="font-mono">
                      {server.address}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

interface ModelChoiceProps {
  server: ServerSummary
  /** The model being connected to, if one is. */
  connecting: string | null
  error: string | null
  onBack: () => void
  onUse: (modelId: string) => void
}

function ModelChoice({ server, connecting, error, onBack, onUse }: ModelChoiceProps) {
  return (
    <div className="px-5 py-4 text-[13px]">
      <button
        type="button"
        onClick={onBack}
        className="-ms-1.5 flex h-7 items-center gap-0.5 rounded-md px-1 text-soft transition-colors hover:text-ink"
      >
        <ChevronLeft size={15} className="rtl:rotate-180" />
        {t('connect.back')}
      </button>
      <p className="mt-2">
        {t('connect.modelsOn', { server: describeServerKind(server.kind), host: server.host })}
      </p>
      <ul className="mt-3 overflow-hidden rounded-xl border border-edge">
        {server.models.map((model) => {
          // What the server says about the model; its id when it says nothing else.
          const details =
            [
              model.contextWindow &&
                t('modelReview.contextValue', { count: formatTokensShort(model.contextWindow) }),
              model.acceptsImages && t('modelReview.supportsImages'),
            ]
              .filter(Boolean)
              .join(' · ') || (model.name !== model.id ? model.id : '')
          return (
            <li
              key={model.id}
              className="flex items-center gap-3 border-edge border-t px-3.5 py-2.5 first:border-t-0"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-[14px]">{model.name}</p>
                {details && <p className="truncate text-faint">{details}</p>}
              </div>
              <Button disabled={connecting !== null} onClick={() => onUse(model.id)}>
                {connecting === model.id && <Spinner size={13} />}
                {t('connect.use')}
              </Button>
            </li>
          )
        })}
      </ul>
      {error && <p className="mt-3 text-danger">{error}</p>}
    </div>
  )
}
