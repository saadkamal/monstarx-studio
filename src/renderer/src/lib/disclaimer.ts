/**
 * The disclaimer, as shown in the app. The repository's DISCLAIMER.md is its
 * one source, and DISCLAIMER-STORE.md that of the copies from the app stores.
 */

import { ABOUT } from '@shared/about'
import disclaimer from '../../../../DISCLAIMER.md?raw'
import storeDisclaimer from '../../../../DISCLAIMER-STORE.md?raw'

function forTheApp(text: string): string {
  return (
    text
      // Each screen that shows it has its own title.
      .replace(/^# .*\n+/, '')
      // In the repository the link is relative; in the app it has to point at GitHub.
      .replace('](LICENSE)', `](${ABOUT.projectUrl}/blob/main/LICENSE)`)
  )
}

const BODIES = { github: forTheApp(disclaimer), store: forTheApp(storeDisclaimer) }

/** The disclaimer a copy shows: a store's copy has its own. */
export function disclaimerBody(store: 'mac' | 'windows' | null): string {
  return store ? BODIES.store : BODIES.github
}
