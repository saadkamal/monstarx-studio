/** Every language's catalogue. An entry a catalogue lacks is shown in English. */

import type { Messages } from '..'
import type { LocaleCode } from '../locales'
import { ar } from './ar'
import { bn } from './bn'
import { da } from './da'
import { de } from './de'
import { en } from './en'
import { es } from './es'
import { et } from './et'
import { fr } from './fr'
import { ha } from './ha'
import { hi } from './hi'
import { id } from './id'
import { it } from './it'
import { ja } from './ja'
import { ko } from './ko'
import { lb } from './lb'
import { ms } from './ms'
import { mt } from './mt'
import { nl } from './nl'
import { ptBR } from './pt-BR'
import { ru } from './ru'
import { sv } from './sv'
import { sw } from './sw'
import { ta } from './ta'
import { th } from './th'
import { vi } from './vi'
import { zhCN } from './zh-CN'

export const MESSAGES: Record<LocaleCode, Messages> = {
  ar,
  bn,
  da,
  de,
  en,
  es,
  et,
  fr,
  ha,
  hi,
  id,
  it,
  ja,
  ko,
  lb,
  ms,
  mt,
  nl,
  'pt-BR': ptBR,
  ru,
  sv,
  sw,
  ta,
  th,
  vi,
  'zh-CN': zhCN,
}
