/**
 * Who uses the model this computer shares: a count in the title bar that
 * opens onto the list of computers, and the same list in Settings.
 */

import {
  clientLabel,
  describeClientStatus,
  describeConnections,
  isClientActive,
} from '@shared/connections'
import { t } from '@shared/i18n'
import type { ShareClient } from '@shared/types'
import clsx from 'clsx'
import { Settings, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { setSettingsOpen, useStudio } from '../state/store'
import { CopyButton, IconButton, Popover, StatusDot } from './ui'

/** How often times such as "3 minutes ago" are brought up to date. */
const CLOCK_TICK_MS = 15_000

/** The time now, updated every few seconds while the component is on screen. */
function useNow(): number {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), CLOCK_TICK_MS)
    return () => clearInterval(timer)
  }, [])
  return now
}

/**
 * Shown in the title bar while sharing is on: how many computers use the
 * model, with a dot that pulses while one of them is getting a reply.
 */
export function ConnectionsButton() {
  const state = useStudio((store) => store.share?.state)
  if (state?.phase !== 'on') return null
  const { clients, addresses } = state
  const replying = clients.some((client) => client.replying > 0)

  return (
    <Popover
      placement="below-end"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          aria-label={t('connections.title')}
          aria-expanded={open}
          title={describeConnections(clients.length)}
          onClick={toggle}
          className={clsx(
            'no-drag flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2 transition-colors duration-150 hover:bg-hover hover:text-ink',
            open ? 'bg-hover text-ink' : clients.length > 0 ? 'text-ink' : 'text-soft',
          )}
        >
          <Users size={15} />
          {clients.length > 0 && <span className="tabular-nums">{clients.length}</span>}
          {replying && <StatusDot tone="ok" pulse />}
        </button>
      )}
    >
      {(close) => (
        <div className="no-drag w-80">
          <div className="flex items-start gap-2 pt-2.5 pb-2 pe-1.5 ps-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium">{t('connections.title')}</p>
              <p className="mt-0.5 text-soft">{describeConnections(clients.length)}</p>
            </div>
            <IconButton
              label={t('connections.settings')}
              onClick={() => {
                close()
                setSettingsOpen(true)
              }}
            >
              <Settings size={14} />
            </IconButton>
          </div>
          {clients.length > 0 ? (
            <ClientList clients={clients} className="border-edge border-t py-1" />
          ) : (
            <p className="border-edge border-t px-3 py-2.5 text-[12.5px] text-soft leading-snug">
              {t('connections.hint')}
            </p>
          )}
          {addresses[0] && (
            <div className="flex items-center gap-1 border-edge border-t pt-1 pe-0.5 ps-3">
              <span
                dir="ltr"
                title={addresses[0]}
                className="selectable min-w-0 flex-1 truncate font-mono text-[12px] text-soft"
              >
                {addresses[0]}
              </span>
              <CopyButton text={addresses[0]} />
            </div>
          )}
        </div>
      )}
    </Popover>
  )
}

/** Each computer with what it is doing, in the order they connected. */
export function ClientList({ clients, className }: { clients: ShareClient[]; className?: string }) {
  const now = useNow()
  return (
    <ul className={className}>
      {clients.map((client) => (
        <ClientRow key={client.address} client={client} now={now} />
      ))}
    </ul>
  )
}

function ClientRow({ client, now }: { client: ShareClient; now: number }) {
  const busy = client.replying > 0
  const details = [client.name ? client.address : null, client.app].filter(Boolean).join(' · ')
  return (
    <li className="flex gap-2.5 px-3 py-1.5">
      <span className="mt-[6px]">
        <StatusDot tone={isClientActive(client, now) ? 'ok' : 'idle'} pulse={busy} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <p dir="auto" className="min-w-0 flex-1 truncate font-medium">
            {clientLabel(client)}
          </p>
          <span className="shrink-0 text-[12px] text-soft">
            {describeClientStatus(client, now)}
          </span>
        </div>
        {details && (
          <p className="truncate text-[12px] text-faint">
            <bdi>{details}</bdi>
          </p>
        )}
      </div>
    </li>
  )
}
