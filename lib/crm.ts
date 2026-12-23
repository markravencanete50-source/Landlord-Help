// Shared rules for the admin: order stages, next steps, renewals and offers. Safe for client and server.
import { getService } from './services'
import type { Service } from './services'
import type { OrderLine } from './order-price'

export type OrderKind = 'order' | 'trade' | 'message'
export type OrderStatus = 'new' | 'quoted' | 'booked' | 'report' | 'contacted' | 'done' | 'cancelled'

/** Card payment. Missing on orders sent as a request. 'test' moved no money. */
export type Payment = 'waiting' | 'paid' | 'failed' | 'expired' | 'refunded' | 'part-refunded' | 'test'

export type OrderProperty = { postcode: string; address: string; bedrooms: string }

export type Order = {
  id: string
  number: string
  kind: OrderKind
  contactId: string
  name: string
  email: string
  phone: string
  company: string
  branch: string
  reference: string
  audience: 'landlord' | 'agent'
  services: string[]
  properties: OrderProperty[]
  preferredDate: string
  notes: string
  estimate: number | null
  /** What the website worked out, service by service. Missing on orders added by hand and older ones. */
  lines?: OrderLine[]
  payment?: Payment
  amountPaid?: number
  amountRefunded?: number
  paidAt?: string
  /** When a private customer asked us to start within the 14 day cancellation period and accepted losing the right once done. */
  askedToStartAt?: string
  stripeSession?: string
  stripePayment?: string
  extraPayments?: string[]
  agreedPrice: number | null
  visitDate: string
  status: OrderStatus
  nextStep: string
  nextDue: string
  createdAt: string
  updatedAt: string
}

export type Contact = {
  id: string
  name: string
  email: string
  phone: string
  company: string
  type: 'landlord' | 'agent'
  /** Only 'yes' may receive reminders and offers. */
  marketing: 'yes' | 'no' | 'not-asked'
  marketingAt: string
  services: string[]
  orderCount: number
  notes: string
  createdAt: string
  lastOrderAt: string
}

export type FollowUp = {
  id: string
  contactId: string
  contactName: string
  orderId: string
  serviceId: string
  kind: 'renewal' | 'offer' | 'manual'
  reason: string
  due: string
  status: 'open' | 'done'
  outcome: string
  createdAt: string
  /** Filled in when listed: false means they have not agreed to reminders or offers. */
  mayMarket?: boolean
}

export type Activity = { id: string; at: string; by: string; text: string; orderId: string }

type Stage = { id: OrderStatus; label: string; next: string; days: number }

const ORDER_STAGES: Stage[] = [
  { id: 'new', label: 'New', next: 'Confirm the price and date with the customer', days: 0 },
  { id: 'quoted', label: 'Price sent', next: 'Check they are happy with the price and date', days: 2 },
  { id: 'booked', label: 'Booked', next: 'Make sure the visit goes ahead', days: 7 },
  { id: 'report', label: 'Job done', next: 'Send the certificate or report, then the invoice', days: 1 },
  { id: 'done', label: 'Completed', next: '', days: 0 },
  { id: 'cancelled', label: 'Cancelled', next: '', days: 0 },
]

const ENQUIRY_STAGES: Stage[] = [
  { id: 'new', label: 'New', next: 'Reply to the message', days: 0 },
  { id: 'contacted', label: 'In touch', next: 'Check whether they need anything else', days: 3 },
  { id: 'done', label: 'Completed', next: '', days: 0 },
  { id: 'cancelled', label: 'Closed', next: '', days: 0 },
]

const TRADE_STAGES: Stage[] = [
  { ...ENQUIRY_STAGES[0], next: 'Call the agency to set up the trade account' },
  { ...ENQUIRY_STAGES[1], next: 'Finish setting up the account' },
  { ...ENQUIRY_STAGES[2], label: 'Account open' },
  ENQUIRY_STAGES[3],
]

export function stagesFor(kind: OrderKind): Stage[] {
  return kind === 'order' ? ORDER_STAGES : kind === 'trade' ? TRADE_STAGES : ENQUIRY_STAGES
}

export function stageOf(kind: OrderKind, status: OrderStatus): Stage {
  return stagesFor(kind).find((s) => s.id === status) ?? stagesFor(kind)[0]
}

export const isOpen = (o: Pick<Order, 'status'>) => o.status !== 'done' && o.status !== 'cancelled'

export const PAYMENT_LABEL: Record<Payment, string> = {
  waiting: 'Not paid yet',
  paid: 'Paid by card',
  failed: 'Payment did not open',
  expired: 'Payment not finished',
  refunded: 'Refunded',
  'part-refunded': 'Part refunded',
  test: 'Test payment',
}

/** Money kept from card payments, after refunds. */
export const cardMoney = (o: Pick<Order, 'amountPaid' | 'amountRefunded'>) => (o.amountPaid ?? 0) - (o.amountRefunded ?? 0)

export const KIND_LABEL: Record<OrderKind, string> = { order: 'Order', trade: 'Trade account', message: 'Message' }

/** Months after the job when it is worth getting back in touch, leaving time to book before the date passes. */
export const RENEWALS: Record<string, { months: number; reason: string }> = {
  'gas-safety': { months: 10, reason: 'Gas safety check due within 2 months' },
  eicr: { months: 57, reason: 'EICR due within 3 months' },
  epc: { months: 117, reason: 'EPC expires within 3 months' },
  pat: { months: 11, reason: 'Yearly PAT test coming up' },
  'rent-guarantee': { months: 11, reason: 'Rent guarantee policy ends next month' },
}

/** Services linked to what this person already bought that they have not ordered yet. */
export function suggestedServices(ordered: string[]): Service[] {
  const ids = ordered.flatMap((id) => getService(id)?.related ?? [])
  return Array.from(new Set(ids))
    .filter((id) => !ordered.includes(id))
    .map((id) => getService(id))
    .filter((s): s is Service => Boolean(s))
    .slice(0, 4)
}

// ---- dates: calendar days are kept as YYYY-MM-DD in UK time
export function today(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' })
}

export function addDays(day: string, days: number): string {
  const d = new Date(`${day}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

export function addMonths(day: string, months: number): string {
  const [y, m, d] = day.split('-').map(Number)
  const last = new Date(Date.UTC(y, m - 1 + months + 1, 0)).getUTCDate()
  return new Date(Date.UTC(y, m - 1 + months, Math.min(d, last))).toISOString().slice(0, 10)
}

export function showDay(day: string): string {
  if (!day) return ''
  // A full time is turned into the UK day first: just after midnight in summer is still the day before in UTC.
  if (day.length > 10) return new Date(day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' })
  return new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export function showTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' })
}
