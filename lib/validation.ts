// Shared client + server validation for the two forms.
import { cleanOptions, needsBedrooms } from './order-price'
import type { Options } from './order-price'

export type FieldErrors = Record<string, string>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// UK postcode (outward + inward code), case and spacing tolerant.
const POSTCODE_RE = /^(GIR ?0AA|[A-PR-UWYZ]([0-9]{1,2}|([A-HK-Y][0-9]([0-9ABEHMNPRV-Y])?)|[0-9][A-HJKPS-UW]) ?[0-9][ABD-HJLNP-UW-Z]{2})$/i

export function isEmail(v: string): boolean {
  return v.length <= 254 && EMAIL_RE.test(v.trim())
}

export function isUkPostcode(v: string): boolean {
  return POSTCODE_RE.test(v.trim())
}

export function normalisePostcode(v: string): string {
  const s = v.replace(/\s+/g, '').toUpperCase()
  if (s.length < 5) return s
  return `${s.slice(0, -3)} ${s.slice(-3)}`
}

/** 10 to 15 digits once spaces, dashes, brackets and a leading + are ignored. */
export function isPhone(v: string): boolean {
  if (!/^[+()\d\s-]+$/.test(v.trim())) return false
  const digits = v.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}

const str = (v: unknown, max = 2000): string => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** A real calendar day written YYYY-MM-DD (31 February is not one). */
export function isDay(v: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const d = new Date(`${v}T12:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v
}

export const MAX_PROPERTIES = 10

export type QuoteProperty = { postcode: string; address: string; bedrooms: string; options: Options }

export type QuoteInput = {
  services: string[]
  audience: 'agent' | 'landlord'
  name: string
  /** Agent mode only. Empty for landlords. */
  company: string
  branch: string
  reference: string
  email: string
  phone: string
  /** Landlords: exactly one. Agents: 1 to MAX_PROPERTIES. */
  properties: QuoteProperty[]
  date: string
  notes: string
  consent: boolean
}

export const START_EARLY_ERROR = 'Please tick this to pay now, or choose to send a request first.'

/**
 * Validates a quote request. Error keys: services, name, company, email, phone, date, consent,
 * properties (count), and properties.<n>.postcode / .address / .bedrooms for each property.
 * Landlord mode takes one property and ignores company fields; agent mode needs a company and
 * accepts up to MAX_PROPERTIES properties.
 */
export function parseQuote(raw: unknown, validServiceIds: string[]): { data: QuoteInput; errors: FieldErrors } {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const services = Array.isArray(r.services)
    ? r.services.filter((s): s is string => typeof s === 'string' && validServiceIds.includes(s))
    : []
  const audience: 'agent' | 'landlord' = r.audience === 'agent' ? 'agent' : 'landlord'
  const rawProps = Array.isArray(r.properties) ? r.properties : []
  const properties: QuoteProperty[] = rawProps
    .filter((p): p is Record<string, unknown> => Boolean(p) && typeof p === 'object')
    .slice(0, MAX_PROPERTIES + 1)
    .map((p) => ({ postcode: str(p.postcode, 12), address: str(p.address, 300), bedrooms: str(p.bedrooms, 3), options: cleanOptions(p.options) }))
  const data: QuoteInput = {
    services: Array.from(new Set(services)),
    audience,
    name: str(r.name, 120),
    company: audience === 'agent' ? str(r.company, 160) : '',
    branch: audience === 'agent' ? str(r.branch, 120) : '',
    reference: audience === 'agent' ? str(r.reference, 120) : '',
    email: str(r.email, 254),
    phone: str(r.phone, 40),
    properties,
    date: str(r.date, 10),
    notes: str(r.notes, 2000),
    consent: r.consent === true,
  }
  const errors: FieldErrors = {}
  if (data.services.length === 0) errors.services = 'Choose at least one service.'
  if (data.name.length < 2) errors.name = 'Enter your name.'
  if (audience === 'agent' && data.company.length < 2) errors.company = 'Enter your company or agency name.'
  if (!isEmail(data.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(data.phone)) errors.phone = 'Enter a phone number with 10 to 15 digits.'
  const max = audience === 'agent' ? MAX_PROPERTIES : 1
  if (properties.length === 0) errors.properties = 'Add at least one property.'
  else if (properties.length > max) {
    errors.properties = audience === 'agent' ? `Add up to ${MAX_PROPERTIES} properties in one request.` : 'Send one property per request, or choose letting agent to add several.'
  }
  const askBedrooms = needsBedrooms(data.services)
  properties.slice(0, max).forEach((p, i) => {
    if (!isUkPostcode(p.postcode)) errors[`properties.${i}.postcode`] = 'Enter a valid UK postcode, for example SW1A 1AA.'
    if (p.address.length < 3) errors[`properties.${i}.address`] = 'Enter the property address.'
    if (p.bedrooms === '' && askBedrooms) errors[`properties.${i}.bedrooms`] = 'Enter the number of bedrooms. The price depends on it.'
    else if (p.bedrooms !== '' && !/^\d{1,2}$/.test(p.bedrooms)) errors[`properties.${i}.bedrooms`] = 'Enter a number of bedrooms.'
  })
  if (data.date !== '' && !isDay(data.date)) errors.date = 'Enter a valid date.'
  if (!data.consent) errors.consent = 'Please tick to agree before sending.'
  return { data, errors }
}

export type TradeInput = {
  company: string
  name: string
  email: string
  phone: string
  properties: string
  branches: string
  services: string[]
  notes: string
  consent: boolean
}

export function parseTrade(raw: unknown, validServiceIds: string[]): { data: TradeInput; errors: FieldErrors } {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const services = Array.isArray(r.services)
    ? r.services.filter((s): s is string => typeof s === 'string' && validServiceIds.includes(s))
    : []
  const data: TradeInput = {
    company: str(r.company, 160),
    name: str(r.name, 120),
    email: str(r.email, 254),
    phone: str(r.phone, 40),
    properties: str(r.properties, 6),
    branches: str(r.branches, 4),
    services: Array.from(new Set(services)),
    notes: str(r.notes, 2000),
    consent: r.consent === true,
  }
  const errors: FieldErrors = {}
  if (data.company.length < 2) errors.company = 'Enter your company or agency name.'
  if (data.name.length < 2) errors.name = 'Enter a contact name.'
  if (!isEmail(data.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(data.phone)) errors.phone = 'Enter a phone number with 10 to 15 digits.'
  if (!/^\d{1,5}$/.test(data.properties)) errors.properties = 'Enter the number of properties you manage.'
  if (!/^\d{1,3}$/.test(data.branches)) errors.branches = 'Enter the number of branches.'
  if (data.services.length === 0) errors.services = 'Choose at least one service.'
  if (!data.consent) errors.consent = 'Please tick to agree before sending.'
  return { data, errors }
}
