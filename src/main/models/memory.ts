/** What inspection says about a model's size against this computer's memory. */

import { formatBytes } from '@shared/format'
import { t } from '@shared/i18n'
import type { Issue, ModelInfo } from '@shared/types'
import type { Host } from './inspect'

export function describeMemory(
  memory: ModelInfo['memory'],
  sizeBytes: number,
  host: Pick<Host, 'memoryIsSystem'>,
): Issue | null {
  if (!memory || memory.fit === 'fits') return null
  const sizes = { size: formatBytes(sizeBytes), limit: formatBytes(memory.limitBytes) }
  // Without a graphics card, llama.cpp runs a model in the computer's own memory.
  const system = host.memoryIsSystem === true
  switch (memory.fit) {
    case 'tight':
      return {
        level: 'warning',
        message: system
          ? t('model.issue.memoryTightSystem.message', sizes)
          : t('model.issue.memoryTight.message', sizes),
        hint: t('model.issue.memoryTight.hint'),
      }
    case 'partial':
      return {
        level: 'warning',
        message: t('model.issue.memoryPartial.message', sizes),
        hint: t('model.issue.memoryPartial.hint'),
      }
    case 'too-large':
      return {
        level: 'warning',
        message: system
          ? t('model.issue.memoryTooLargeSystem.message', sizes)
          : t('model.issue.memoryTooLarge.message', sizes),
        hint: t('model.issue.memoryTooLarge.hint'),
      }
  }
}
