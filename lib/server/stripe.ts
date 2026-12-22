import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { dbConfigured } from './db'
import { isTrying } from './session'

// Card payments on Stripe's own payment page, called over plain HTTPS like the House of Lettings checkout. Card details
// never reach this site. Card payment stays off until STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET are both set.
const key = () => process.env.STRIPE_SECRET_KEY ?? ''
// Only a local test run, which uses the database emulator, may talk to a stand-in for Stripe.
const API = (process.env.FIRESTORE_EMULATOR_HOST && process.env.STRIPE_STAND_IN) || 'https://api.stripe.com/v1'

export type StripeMode = 'off' | 'test' | 'live'
export function stripeMode(): StripeMode {
  if (!process.env.STRIPE_WEBHOOK_SECRET || !dbConfigured() || process.env.STRIPE_CARD_PAYMENTS === 'off') return 'off'
  return /^(sk|rk)_live_/.test(key()) ? 'live' : /^(sk|rk)_test_/.test(key()) ? 'test' : 'off'
}

/** Whether this visitor may pay by card. With a test key only an admin trying it out can, so no customer ever "pays" with nothing. */
export async function cardOffered(): Promise<{ card: boolean; test: boolean }> {
  const mode = stripeMode()
  const test = mode === 'test'
  return { card: mode === 'live' || (test && (await isTrying())), test }
}

export type Session = {
  id: string
  url: string | null
  status: 'open' | 'complete' | 'expired'
  payment_status: 'paid' | 'unpaid' | 'no_payment_required'
  amount_total: number | null
  payment_intent: string | null
  livemode: boolean
  metadata: Record<string, string> | null
}

type Params = { [k: string]: string | number | undefined | Params | Params[] }

/** Stripe's form encoding: a[b][0][c]=x */
function encode(params: Params, prefix = ''): [string, string][] {
  return Object.entries(params).flatMap(([k, v]): [string, string][] => {
    const name = prefix ? `${prefix}[${k}]` : k
    if (v === undefined) return []
    if (Array.isArray(v)) return v.flatMap((item, i) => encode(item, `${name}[${i}]`))
    return typeof v === 'object' ? encode(v, name) : [[name, String(v)]]
  })
}

async function call<T>(path: string, params?: Params, once?: string): Promise<T> {
  const send = () =>
    fetch(`${API}${path}`, {
      method: params ? 'POST' : 'GET',
      headers: {
        Authorization: `Bearer ${key()}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        ...(once ? { 'Idempotency-Key': once } : {}),
      },
      body: params ? new URLSearchParams(encode(params)).toString() : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
  // One retry for a dropped connection. The Idempotency-Key makes sure Stripe acts once only.
  const res = await send().catch(send)
  const json = (await res.json().catch(() => ({}))) as T & { error?: { message?: string } }
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${json.error?.message ?? 'no reason given'}`)
  return json
}

export function createSession(o: {
  orderId: string
  number: string
  email: string
  lines: { name: string; detail: string; amount: number }[]
  successUrl: string
  cancelUrl: string
}): Promise<Session> {
  const metadata = { site: 'landlord-help', orderId: o.orderId, number: o.number }
  return call<Session>(
    '/checkout/sessions',
    {
      mode: 'payment',
      customer_email: o.email,
      client_reference_id: o.orderId,
      success_url: o.successUrl,
      cancel_url: o.cancelUrl,
      expires_at: Math.floor(Date.now() / 1000) + 23 * 3600,
      metadata,
      payment_intent_data: { description: `Landlord Help order ${o.number}`, receipt_email: o.email, metadata },
      line_items: o.lines.map((l) => ({
        quantity: 1,
        price_data: {
          currency: 'gbp',
          unit_amount: Math.round(l.amount * 100),
          product_data: { name: l.name.slice(0, 250), description: l.detail.slice(0, 500) || undefined },
        },
      })),
    },
    `lh-${o.orderId}-${Date.now()}`,
  )
}

export const readSession = (id: string) => call<Session>(`/checkout/sessions/${encodeURIComponent(id)}`)
export const closeSession = (id: string) => call<Session>(`/checkout/sessions/${encodeURIComponent(id)}/expire`, {})

/** Checks that a webhook call really came from Stripe, and within the last 5 minutes. */
export function fromStripe(payload: string, header: string | null): boolean {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!header || !secret) return false
  const parts = header.split(',').map((p) => p.trim().split('='))
  const at = Number(parts.find(([k]) => k === 't')?.[1])
  if (!Number.isFinite(at) || Math.abs(Date.now() / 1000 - at) > 300) return false
  const want = createHmac('sha256', secret).update(`${at}.${payload}`).digest()
  return parts.some(([k, v]) => {
    if (k !== 'v1') return false
    const got = Buffer.from(v ?? '', 'hex')
    return got.length === want.length && timingSafeEqual(got, want)
  })
}
