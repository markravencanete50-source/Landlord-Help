// Shared client + server validation for the two forms.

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

export type QuoteInput = {
  services: string[]
  audience: 'agent' | 'landlord'
  name: string
  company: string
  email: string
  phone: string
  postcode: string
  address: string
  bedrooms: string
  date: string
  notes: string
  consent: boolean
}

export function parseQuote(raw: unknown, validServiceIds: string[]): { data: QuoteInput; errors: FieldErrors } {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const services = Array.isArray(r.services)
    ? r.services.filter((s): s is string => typeof s === 'string' && validServiceIds.includes(s))
    : []
  const data: QuoteInput = {
    services: Array.from(new Set(services)),
    audience: r.audience === 'agent' ? 'agent' : 'landlord',
    name: str(r.name, 120),
    company: str(r.company, 160),
    email: str(r.email, 254),
    phone: str(r.phone, 40),
    postcode: str(r.postcode, 12),
    address: str(r.address, 300),
    bedrooms: str(r.bedrooms, 3),
    date: str(r.date, 10),
    notes: str(r.notes, 2000),
    consent: r.consent === true,
  }
  const errors: FieldErrors = {}
  if (data.services.length === 0) errors.services = 'Choose at least one service.'
  if (data.name.length < 2) errors.name = 'Enter your name.'
  if (data.audience === 'agent' && data.company.length < 2) errors.company = 'Enter your company or agency name.'
  if (!isEmail(data.email)) errors.email = 'Enter a valid email address.'
  if (!isPhone(data.phone)) errors.phone = 'Enter a phone number with 10 to 15 digits.'
  if (!isUkPostcode(data.postcode)) errors.postcode = 'Enter a valid UK postcode, for example SW1A 1AA.'
  if (data.address.length < 3) errors.address = 'Enter the property address.'
  if (data.bedrooms !== '' && !/^\d{1,2}$/.test(data.bedrooms)) errors.bedrooms = 'Enter a number of bedrooms.'
  if (data.date !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.date = 'Enter a valid date.'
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
