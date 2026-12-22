import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import { canReduceMemory } from '@shared/params'
import type { LoadTarget, MemorySaverSettings } from '@shared/types'
import { useId } from 'react'
import { clearMemorySaverCache, reloadModel, updateParams } from '../state/store'
import { useParams } from './Composer'
import { Button, Select } from './ui'

function selection(settings: MemorySaverSettings) {
  return settings.compactMemory ? 'compact' : String(settings.memorySaverGB ?? 0)
}

export function MemorySaverField({
  target,
  loaded = false,
  canClear = false,
}: {
  target: LoadTarget
  loaded?: boolean
  canClear?: boolean
}) {
  const { model, adapter } = target
  const params = useParams(model)
  const value = selection(params)
  const id = useId()
  if (!canReduceMemory(model)) return null
  const hint = params.memorySaverGB
    ? adapter
      ? t('memorySaver.incompatible')
      : t('memorySaver.hint')
    : t('memorySaver.compactHint')
  return (
    <section className={loaded ? undefined : 'border-edge border-t px-5 py-3'}>
      <label htmlFor={id} className="mb-1.5 block font-medium text-[13px]">
        {t('memorySaver.label')}
      </label>
      <div className="flex gap-2">
        <Select
          id={id}
          className="min-w-0 flex-1"
          value={value}
          onChange={(event) => {
            const next = event.target.value
            updateParams(model, {
              compactMemory: next === 'compact',
              memorySaverGB: next === '10' ? 10 : next === '5' ? 5 : 0,
            })
          }}
        >
          <option value={0}>{t('modelPanel.thinkingOff')}</option>
          <option value="compact">{t('memorySaver.compact')}</option>
          {model.supportsMemorySaver &&
            [10, 5].map((gb) => (
              <option key={gb} value={gb} disabled={!!adapter}>
                {formatBytes(gb * 1e9)}
              </option>
            ))}
        </Select>
        {loaded && value !== selection(target) && (
          <Button onClick={() => void reloadModel()}>{t('modelPanel.reload')}</Button>
        )}
      </div>
      <p className="mt-1.5 text-[12px] text-soft">{hint}</p>
      {canClear && model.hasMemorySaverCache && (
        <Button className="mt-2" onClick={() => void clearMemorySaverCache(model.path)}>
          {t('memorySaver.clear')}
        </Button>
      )}
    </section>
  )
}
