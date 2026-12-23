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
export const PAGES_UPDATED = '2026-12-23'

export const SITE_TAGLINE = 'Every landlord service, at a price you can see before you ask'

/** Single contact phone number. Leave empty to hide all phone UI. */
export const CONTACT_PHONE: string = '0161 768 1758'

/** Public contact email. Leave empty to hide it. */
export const CONTACT_EMAIL: string = 'info@houseoflettings.co.uk'

const CONTACT_ROUTES = [CONTACT_EMAIL && `email ${CONTACT_EMAIL}`, CONTACT_PHONE && `call ${CONTACT_PHONE}`].filter(Boolean)

/** Shown when a form cannot be sent. Only names contact details that are actually published. */
export const SEND_FAILED_MESSAGE = `We could not send this right now. Your answers are still on this page, so please try again in a few minutes${
  CONTACT_ROUTES.length ? `, or ${CONTACT_ROUTES.join(' or ')}` : ''
}.`

/** Shown in the footer and on the about page. */
export const DELIVERED_BY = 'Delivered by the House of Lettings team'

/**
 * The company behind the site. Name, number and office match Companies House; the memberships match the House of Lettings
 * website (lib/credentials.ts in that repo). Change them here and every page follows.
 */
export const COMPANY = {
  name: 'House of Lettings Limited',
  number: '11676443',
  street: 'Peter House, Oxford Street',
  city: 'Manchester',
  postcode: 'M1 5AN',
  hours: 'Monday to Friday, 8am to 7pm',
  ombudsman: 'T02474-0',
  clientMoney: 'CMP006534',
  ico: 'ZB607169',
  complaintsUrl: 'https://www.houseoflettings.uk/complaints',
  /** Letting agents must publish their client money certificate (SI 2019/386, regulation 4). */
  clientMoneyCertificate: 'https://www.houseoflettings.uk/certificates/client-money-protect-CMP006534.pdf',
  ombudsmanCertificate: 'https://www.houseoflettings.uk/certificates/the-property-ombudsman-T02474-0.pdf',
} as const

export const COMPANY_ADDRESS = `${COMPANY.street}, ${COMPANY.city} ${COMPANY.postcode}`

/** The second office. */
export const LEEDS_OFFICE = { address: '199 Roundhay Road, Harehills, Leeds LS8 5PL', phone: '0113 868 9212' } as const

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
