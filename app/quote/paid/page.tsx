import type { Metadata } from 'next'
import Link from 'next/link'
import { ClearDraft } from '@/components/ClearDraft'
import { PageHero } from '@/components/PageHero'
import type { Order } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { settle } from '@/lib/server/payments'
import { readSession, stripeMode } from '@/lib/server/stripe'

export const metadata: Metadata = { title: 'Your payment', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

/** Stripe sends the customer here. The payment is checked with Stripe itself, never taken from the address of the page. */
async function check(id: unknown): Promise<{ state: 'paid' | 'test' | 'waiting' | 'unknown'; order?: Order | null; amount?: number }> {
  if (typeof id !== 'string' || !/^cs_[A-Za-z0-9_]{10,200}$/.test(id) || stripeMode() === 'off') return { state: 'unknown' }
  try {
    const session = await readSession(id)
    const order = await settle(session)
    if (!order) return { state: 'unknown' }
    if (session.payment_status !== 'paid') return { state: 'waiting', order }
    return { state: session.livemode ? 'paid' : 'test', order, amount: (session.amount_total ?? 0) / 100 }
  } catch (e) {
    console.error('Checking a payment failed', e instanceof Error ? e.message : e)
    return { state: 'waiting' }
  }
}

const TITLE = { paid: 'Payment received, thank you', test: 'Test payment finished', waiting: 'We are checking your payment', unknown: 'We could not find that payment' }

export default async function PaidPage({ searchParams }: { searchParams: Promise<{ session_id?: string | string[] }> }) {
  const { state, order, amount } = await check((await searchParams).session_id)
  return (
    <>
      <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Your payment' }]} title={TITLE[state]} />
      <section className="sec sec--light" aria-label="Your order">
        <div className="wrap">
          <div className="quote-done">
            {state === 'paid' && (
              <>
                <ClearDraft />
                <h2>What happens next</h2>
                <p>
                  We received {formatGBP(amount ?? 0)} for order <strong>{order?.number}</strong>. We will contact you to confirm the date and how to
                  get into the property. If anything about the price needs to change, we tell you before work starts.
                </p>
              </>
            )}
            {state === 'test' && <p>Order {order?.number} went through with a test card. No money was taken and it is not counted as paid.</p>}
            {state === 'waiting' && (
              <p>
                {order ? `Order ${order.number} is saved. ` : ''}Your payment has not been confirmed yet. Please do not pay again. Refresh this page in a minute, or{' '}
                <Link href="/contact">contact us</Link> and we will check it for you.
              </p>
            )}
            {state === 'unknown' && (
              <p>
                This link does not match a payment. If you have paid, <Link href="/contact">contact us</Link> and we will check it for you.
              </p>
            )}
            <div className="btn-row">
              <Link href="/services" className="btn">
                See all services
              </Link>
              <Link href="/contact" className="btn btn--outline">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
