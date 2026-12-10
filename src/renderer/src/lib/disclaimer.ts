/** The disclaimer, as shown in the app. The repository's DISCLAIMER.md is its one source. */

import { ABOUT } from '@shared/about'
import disclaimer from '../../../../DISCLAIMER.md?raw'

export const DISCLAIMER_BODY = disclaimer
  // Each screen that shows it has its own title.
  .replace(/^# .*\n+/, '')
  // In the repository the link is relative; in the app it has to point at GitHub.
  .replace('](LICENSE)', `](${ABOUT.projectUrl}/blob/main/LICENSE)`)
