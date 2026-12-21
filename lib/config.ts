// Central site configuration. Owner-editable constants live here.

export const SITE_NAME = 'Landlord Help'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://landlordhelp.co.uk').replace(/\/$/, '')
export const SITE_TAGLINE = 'Every landlord service, priced up front and booked in minutes'

/**
 * TRADE_DISCOUNT: PLACEHOLDER. Share of the landlord price taken off for agents
 * on a trade account (0.10 = 10% off). Change this one number and every trade
 * price on the site updates.
 */
export const TRADE_DISCOUNT = 0.1

/** Single contact phone number. Leave empty to hide all phone UI. */
export const CONTACT_PHONE: string = ''

/** Shown in the footer and on the about page. */
export const DELIVERED_BY = 'Delivered by the House of Lettings team'

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
