import { NextResponse } from 'next/server'
import { abandon, refunded, settle } from '@/lib/server/payments'
import { fromStripe } from '@/lib/server/stripe'

export const runtime = 'nodejs'

/** Stripe reports payments here. Anything not signed by Stripe is refused. */
export async function POST(request: Request) {
  const payload = await request.text()
  if (!fromStripe(payload, request.headers.get('stripe-signature'))) return NextResponse.json({ ok: false }, { status: 400 })
  try {
    const event = JSON.parse(payload)
    const what = event.data.object
    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') await settle(what)
    else if (event.type === 'checkout.session.expired') await abandon(what)
    else if (event.type === 'charge.refunded') await refunded(what)
  } catch (e) {
    console.error('Recording a Stripe event failed', e instanceof Error ? e.message : e)
    return NextResponse.json({ ok: false }, { status: 500 }) // Stripe tries again later
  }
  return NextResponse.json({ ok: true })
}
