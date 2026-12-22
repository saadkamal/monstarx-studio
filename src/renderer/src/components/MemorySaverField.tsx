import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import { canReduceMemory, MEMORY_SAVER_PRESETS } from '@shared/params'
import type { LoadTarget, MemorySaverGB, MemorySaverSettings, ModelInfo } from '@shared/types'
import { useId } from 'react'
import { reloadModel, updateParams } from '../state/store'
import { useParams } from './Composer'
import { Button, Select } from './ui'

/** A model this small runs in 10 GB as it is. */
const DENSE_BYTES = 9e9

function selection(settings: MemorySaverSettings) {
  return settings.compactMemory ? 'compact' : String(settings.memorySaverGB ?? 0)
}

function saverHint(model: ModelInfo, gb: MemorySaverGB) {
  const hints = [t('memorySaver.hint')]
  if (gb === 5 && model.memorySaverImagesNeedMore) hints.push(t('memorySaver.imagesHint'))
  if (model.memorySaverDraftBytes) {
    hints.push(t('memorySaver.draftHint', { size: formatBytes(model.memorySaverDraftBytes) }))
  }
  return hints.join(' ')
}

export function MemorySaverField({
  target,
  loaded = false,
}: {
  target: LoadTarget
  loaded?: boolean
}) {
  const { model, adapter } = target
  const params = useParams(model)
  const value = selection(params)
  const id = useId()
  if (!canReduceMemory(model)) return null
  const hint = params.memorySaverGB
    ? adapter
      ? t('memorySaver.incompatible')
      : saverHint(model, params.memorySaverGB)
    : t('memorySaver.compactHint')
  // Someone looking for a preset on a large model without one is told why.
  const dense = model.memorySaverPresets?.length === 0 && model.sizeBytes > DENSE_BYTES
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
              memorySaverGB: MEMORY_SAVER_PRESETS.find((gb) => String(gb) === next) ?? 0,
            })
          }}
        >
          <option value={0}>{t('modelPanel.thinkingOff')}</option>
          <option value="compact">{t('memorySaver.compact')}</option>
          {model.memorySaverPresets?.map((gb) => (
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
      {dense && <p className="mt-1.5 text-[12px] text-soft">{t('memorySaver.dense')}</p>}
    </section>
  )
}
