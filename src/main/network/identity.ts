/**
 * How this app introduces itself to servers on other computers.
 *
 * Every request says which app it comes from, so another MonstarX Studio can
 * tell a copy of itself from other apps. A server this app actually uses also
 * learns the computer's name, so its owner can see who is connected. Looking
 * at a server's models before connecting does not send the name.
 */

/** The product token this app sends; servers look for it to recognise the app. */
export const USER_AGENT_PRODUCT = 'MonstarXStudio'
const THIS_APP = new RegExp(`^${USER_AGENT_PRODUCT}(/|$)`)
/** The header that carries this computer's name, encoded as a URI component. */
export const NAME_HEADER = 'x-monstarx-name'

let userAgent: string = USER_AGENT_PRODUCT
let computerName: string | null = null

/** Set once at start-up, and again when the computer's name is known. */
export function setIdentity(identity: { version: string; name: string | null }): void {
  userAgent = `${USER_AGENT_PRODUCT}/${identity.version}`
  computerName = identity.name
}

/** For any request to a server elsewhere. */
export function appHeaders(): Record<string, string> {
  return { 'user-agent': userAgent }
}

/** For requests to a server this app uses: also the computer's name. */
export function connectedHeaders(): Record<string, string> {
  return computerName
    ? { ...appHeaders(), [NAME_HEADER]: encodeURIComponent(computerName) }
    : appHeaders()
}

/** Whether a request comes from MonstarX Studio, by its user agent. */
export function isFromThisApp(userAgentHeader: string | undefined): boolean {
  return userAgentHeader !== undefined && THIS_APP.test(userAgentHeader)
}
