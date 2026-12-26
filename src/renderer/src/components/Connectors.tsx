/** Connectors in Settings: the list, and the form to add or change one. */

import { joinCommand } from '@shared/agent'
import { t } from '@shared/i18n'
import type { Connector } from '@shared/types'
import { Pencil, Plus, X } from 'lucide-react'
import { type FormEvent, useEffect, useId, useRef, useState } from 'react'
import { splitCommand } from '../lib/agent'
import {
  checkConnector,
  deleteConnector,
  enableConnector,
  loadConnectors,
  saveConnector,
} from '../state/agent'
import { errorMessage, showNotice, useStudio } from '../state/store'
import { Button, Dialog, IconButton, Segmented, Spinner, StatusDot, Switch } from './ui'

const FIELD =
  'selectable h-8 w-full rounded-lg border border-edge bg-raised px-2.5 text-[13px] outline-none transition-colors focus:border-faint'

export function ConnectorList({ onEdit }: { onEdit: (connector: Connector | null) => void }) {
  const connectors = useStudio((state) => state.connectors)
  useEffect(() => {
    void loadConnectors()
  }, [])
  return (
    <div className="border-edge border-t px-5 py-4">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <p className="font-medium">{t('connectors.title')}</p>
          <p className="mt-0.5 text-[12.5px] text-soft leading-snug">{t('connectors.hint')}</p>
        </div>
        <Button onClick={() => onEdit(null)}>{t('connectors.add')}</Button>
      </div>
      {connectors && connectors.length > 0 && (
        <ul className="mt-3 rounded-xl bg-surface py-1">
          {connectors.map((connector) => (
            <ConnectorRow
              key={connector.id}
              connector={connector}
              onEdit={() => onEdit(connector)}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

function ConnectorRow({ connector, onEdit }: { connector: Connector; onEdit: () => void }) {
  const [busy, setBusy] = useState<'check' | 'sign-in' | null>(null)
  const { id, name, enabled, check } = connector
  const run = (signIn: boolean) => {
    setBusy(signIn ? 'sign-in' : 'check')
    void checkConnector(id, signIn).finally(() => setBusy(null))
  }
  return (
    <li className="flex items-center gap-2.5 px-3.5 py-2">
      <StatusDot
        tone={
          !enabled || !check
            ? 'idle'
            : check.state === 'connected'
              ? 'ok'
              : check.state === 'sign-in'
                ? 'warn'
                : 'danger'
        }
      />
      <div className="min-w-0 flex-1">
        <p dir="auto" className="truncate font-medium">
          {name}
        </p>
        <p
          className="line-clamp-2 text-[12px] text-soft"
          title={check?.state === 'connected' ? check.tools.join(', ') : undefined}
        >
          {busy === 'sign-in'
            ? t('connectors.finishInBrowser')
            : busy === 'check'
              ? t('connectors.connecting')
              : check?.state === 'connected'
                ? t('connectors.tools', { count: check.tools.length })
                : check?.state === 'sign-in'
                  ? t('connectors.needsSignIn')
                  : check?.state === 'failed'
                    ? check.reason
                    : null}
        </p>
      </div>
      {busy ? (
        <Spinner />
      ) : check?.state === 'sign-in' ? (
        <Button onClick={() => run(true)}>{t('connectors.signIn')}</Button>
      ) : check?.state !== 'connected' ? (
        <Button onClick={() => run(false)}>{t('connectors.check')}</Button>
      ) : null}
      <IconButton label={t('connectors.edit', { name })} onClick={onEdit}>
        <Pencil size={14} />
      </IconButton>
      <Switch
        label={name}
        checked={enabled}
        onChange={(checked) => void enableConnector(id, checked)}
      />
    </li>
  )
}

interface KeyRow {
  id: number
  name: string
  /** Null for a value saved before and not typed again. */
  value: string | null
}

export function ConnectorForm({
  connector,
  onClose,
}: {
  connector: Connector | null
  onClose: () => void
}) {
  const nameId = useId()
  const placeId = useId()
  const target = connector?.target
  const [kind, setKind] = useState<'web' | 'program'>(target?.type ?? 'web')
  const [name, setName] = useState(connector?.name ?? '')
  const [url, setUrl] = useState(target?.type === 'web' ? target.url : '')
  const [command, setCommand] = useState(
    target?.type === 'program' ? joinCommand([target.command, ...target.args]) : '',
  )
  const [keys, setKeys] = useState<KeyRow[]>(
    (connector?.secrets ?? []).map((secret, id) => ({ id, name: secret, value: null })),
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const web = kind === 'web'
  // Trying it out can take a while. Closed meanwhile, the form has nothing left to say.
  const open = useRef(true)
  useEffect(() => {
    open.current = true
    return () => {
      open.current = false
    }
  }, [])

  const change = (id: number, patch: Partial<KeyRow>) =>
    setKeys(keys.map((key) => (key.id === id ? { ...key, ...patch } : key)))
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError(null)
    const [program = '', ...args] = splitCommand(command)
    try {
      const saved = await saveConnector({
        id: connector?.id ?? null,
        name,
        target: web
          ? { type: 'web', url: url.trim() }
          : { type: 'program', command: program, args },
        secrets: keys
          .filter((key) => key.name.trim() !== '')
          .map((key) => ({ name: key.name.trim(), value: key.value })),
      })
      if (!open.current) return
      if (saved) onClose()
      else setBusy(false)
    } catch (reason) {
      if (!open.current) showNotice(errorMessage(reason))
      setError(errorMessage(reason))
      setBusy(false)
    }
  }

  return (
    <Dialog
      title={connector ? t('connectors.editTitle') : t('connectors.addTitle')}
      onClose={onClose}
    >
      <form className="flex flex-col gap-4 px-5 py-4" onSubmit={(event) => void submit(event)}>
        <div>
          <label htmlFor={nameId} className="mb-1.5 block font-medium">
            {t('connectors.name')}
          </label>
          <input
            id={nameId}
            dir="auto"
            className={FIELD}
            value={name}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <Segmented
          label={t('connectors.kind')}
          value={kind}
          options={[
            { value: 'web', label: t('connectors.web') },
            { value: 'program', label: t('connectors.program') },
          ]}
          onChange={setKind}
        />
        <div>
          <label htmlFor={placeId} className="mb-1.5 block font-medium">
            {web ? t('connectors.address') : t('connectors.command')}
          </label>
          <input
            id={placeId}
            dir="ltr"
            className={`${FIELD} font-mono`}
            placeholder={
              web ? 'https://example.com/mcp' : 'npx -y @modelcontextprotocol/server-memory'
            }
            value={web ? url : command}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) =>
              web ? setUrl(event.target.value) : setCommand(event.target.value)
            }
          />
          <p className="mt-1.5 text-[12.5px] text-soft">
            {web ? t('connectors.trustWeb') : t('connectors.commandHint')}
          </p>
          {!web && <p className="mt-1 text-[12.5px] text-warn">{t('connectors.trustProgram')}</p>}
        </div>
        <fieldset>
          <legend className="font-medium">{t('connectors.keys')}</legend>
          <p className="mt-0.5 text-[12.5px] text-soft">
            {web ? t('connectors.keysHintWeb') : t('connectors.keysHintProgram')}
          </p>
          {keys.map((key) => (
            <div key={key.id} className="mt-2 flex items-center gap-2">
              <input
                dir="ltr"
                aria-label={t('connectors.keyName')}
                className={`${FIELD} max-w-44 font-mono`}
                placeholder={web ? 'Authorization' : 'API_KEY'}
                value={key.name}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) =>
                  // A saved value belongs to its name.
                  change(key.id, { name: event.target.value, value: key.value ?? '' })
                }
              />
              <input
                dir="ltr"
                type="password"
                aria-label={t('connectors.keyValue')}
                className={`${FIELD} font-mono`}
                placeholder={key.value === null ? t('connectors.keySaved') : web ? 'Bearer …' : ''}
                value={key.value ?? ''}
                autoComplete="off"
                onChange={(event) => change(key.id, { value: event.target.value })}
              />
              <IconButton
                label={t('connectors.removeKey', { name: key.name })}
                onClick={() => setKeys(keys.filter((other) => other.id !== key.id))}
              >
                <X size={14} />
              </IconButton>
            </div>
          ))}
          <Button
            variant="ghost"
            className="-ms-2 mt-2"
            onClick={() =>
              setKeys([
                ...keys,
                { id: Math.max(-1, ...keys.map((key) => key.id)) + 1, name: '', value: '' },
              ])
            }
          >
            <Plus size={14} />
            {t('connectors.addKey')}
          </Button>
        </fieldset>
        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}
        <div className="flex items-center gap-2">
          {connector && (
            <Button
              variant="ghost"
              className="text-danger! hover:bg-danger/10"
              disabled={busy}
              onClick={() => void deleteConnector(connector.id).then(onClose)}
            >
              {t('connectors.remove')}
            </Button>
          )}
          <span className="flex-1" />
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary" disabled={busy}>
            {busy && <Spinner size={13} />}
            {busy ? t('connectors.connecting') : t('connectors.save')}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
