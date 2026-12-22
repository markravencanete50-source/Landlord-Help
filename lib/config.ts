// Central site configuration. Owner-editable constants live here.

export const SITE_NAME = 'Landlord Help'

/**
 * Address used in canonical links, the sitemap and structured data. NEXT_PUBLIC_SITE_URL wins; otherwise Vercel
 * supplies the project's production domain, so adding a custom domain there updates it on the next deploy.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://landlord-help-theta.vercel.app'
).replace(/\/$/, '')

/** The day the main pages (home, prices, about and so on) last changed in a way a reader would notice. */
export const PAGES_UPDATED = '2026-12-22'

export const SITE_TAGLINE = 'Every landlord service, at a price you can see before you ask'

/** Single contact phone number. Leave empty to hide all phone UI. */
export const CONTACT_PHONE: string = ''

/** Public contact email. Leave empty to hide it. */
export const CONTACT_EMAIL: string = ''

const CONTACT_ROUTES = [CONTACT_EMAIL && `email ${CONTACT_EMAIL}`, CONTACT_PHONE && `call ${CONTACT_PHONE}`].filter(Boolean)

/** Shown when a form cannot be sent. Only names contact details that are actually published. */
export const SEND_FAILED_MESSAGE = `We could not send this right now. Your answers are still on this page, so please try again in a few minutes${
  CONTACT_ROUTES.length ? `, or ${CONTACT_ROUTES.join(' or ')}` : ''
}.`

/** Shown in the footer and on the about page. */
export const DELIVERED_BY = 'Delivered by the House of Lettings team'

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
