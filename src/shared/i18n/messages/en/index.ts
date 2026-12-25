/**
 * English, the source language. Other languages translate exactly these keys.
 *
 * The catalogue is split by area of the app to keep each file readable. A key
 * names where the text appears and what it is, never the text itself:
 * `chooser.title`, not `chooseAModel`.
 */

import { agent } from './agent'
import { chat } from './chat'
import { common } from './common'
import { core } from './core'
import { panels } from './panels'

export const en = { ...common, ...chat, ...agent, ...panels, ...core } as const
