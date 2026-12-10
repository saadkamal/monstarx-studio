/// <reference types="vite/client" />

import type { StudioApi } from '@shared/ipc'

declare global {
  interface Window {
    /** The bridge to the app core, exposed by the preload script. */
    studio: StudioApi
  }
}
