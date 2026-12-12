import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type { LoadTarget, MemorySaverGB } from '@shared/types'
import { useId } from 'react'
import { clearMemorySaverCache, reloadModel, updateParams } from '../state/store'
import { useParams } from './Composer'
import { Button, Select } from './ui'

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
  const budget = useParams(model).memorySaverGB ?? 0
  const id = useId()
  if (!model.supportsMemorySaver) return null
  return (
    <section>
      <label htmlFor={id} className="mb-1.5 block font-medium text-[13px]">
        {t('memorySaver.label')}
      </label>
      <div className="flex gap-2">
        <Select
          id={id}
          className="min-w-0 flex-1"
          value={budget}
          onChange={(event) =>
            updateParams(model, { memorySaverGB: Number(event.target.value) as MemorySaverGB })
          }
        >
          <option value={0}>{t('modelPanel.thinkingOff')}</option>
          {[10, 5].map((gb) => (
            <option key={gb} value={gb} disabled={!!adapter}>
              {formatBytes(gb * 1e9)}
            </option>
          ))}
        </Select>
        {loaded && budget !== (target.memorySaverGB ?? 0) && (
          <Button onClick={() => void reloadModel()}>{t('modelPanel.reload')}</Button>
        )}
      </div>
      <p className="mt-1.5 text-[12px] text-soft">
        {adapter ? t('memorySaver.incompatible') : t('memorySaver.hint')}
      </p>
      {canClear && model.hasMemorySaverCache && (
        <Button className="mt-2" onClick={() => void clearMemorySaverCache(model.path)}>
          {t('memorySaver.clear')}
        </Button>
      )}
    </section>
  )
}
