import { NextResponse } from 'next/server'
import { SERVICES, getService } from '@/lib/services'
import { START_EARLY_ERROR, parseQuote, normalisePostcode } from '@/lib/validation'
import { NOT_CONFIGURED_MESSAGE } from '@/lib/email'
import { cardAllowed, priceOrder } from '@/lib/order-price'
import { formatGBP } from '@/lib/pricing'
import { takeIn } from '@/lib/server/intake'
import { payLater, startPayment } from '@/lib/server/payments'
import { cardOffered } from '@/lib/server/stripe'
import { FORM_LIMIT, TOO_MANY_MESSAGE, allow } from '@/lib/server/limit'

import type { NewOrder } from '@/lib/server/crm'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 })
  }
  // Honeypot: bots fill hidden fields. Pretend nothing happened, send nothing.
  if (body && typeof body === 'object' && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true })
  }

  const { data, errors } = parseQuote(body, SERVICES.map((s) => s.id))
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: 'Please check the highlighted fields.', errors }, { status: 422 })
  }

  const names = data.services.map((id) => getService(id)?.name ?? id).join(', ')
  const propertyRows: [string, string][] =
    data.properties.length === 1
      ? [
          ['Postcode', normalisePostcode(data.properties[0].postcode)],
          ['Address', data.properties[0].address],
          ['Bedrooms', data.properties[0].bedrooms],
        ]
      : data.properties.map((p, i) => [
          `Property ${i + 1}`,
          `${normalisePostcode(p.postcode)}\n${p.address}\nBedrooms: ${p.bedrooms || '-'}`,
        ])
  const marketing = (body as Record<string, unknown>).marketing === true
  if (!(await allow('form', ...FORM_LIMIT))) return NextResponse.json({ ok: false, message: TOO_MANY_MESSAGE }, { status: 429 })
  // The total is always worked out here. What the browser sent is only used to spot that a price has changed since.
  const price = priceOrder(data.services, data.properties)
  const order: NewOrder = {
    kind: 'order',
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    branch: data.branch,
    reference: data.reference,
    audience: data.audience,
    services: data.services,
    properties: data.properties.map(({ address, bedrooms, postcode }) => ({ address, bedrooms, postcode: normalisePostcode(postcode) })),
    preferredDate: data.date,
    notes: data.notes,
    marketing,
    lines: price.lines,
    estimate: price.lines.length ? price.total : null,
  }

  const { pay, expectedTotal, retry, startEarly } = body as Record<string, unknown>
  const alreadyPaid = () =>
    NextResponse.json({ ok: false, message: 'This order has already been paid, so you were not charged again. We will be in touch to confirm the date.' }, { status: 409 })
  if (pay === true) {
    if (!cardAllowed(data.services) || price.onRequest.length || price.total <= 0 || !(await cardOffered()).card) {
      return NextResponse.json({ ok: false, message: 'Card payment is not available for this order. Send it as a request instead.' }, { status: 409 })
    }
    if (expectedTotal !== price.total) {
      return NextResponse.json({ ok: false, message: 'A price has changed since you opened this page. Refresh it to see the new total. Nothing was charged.' }, { status: 409 })
    }
    if (data.audience === 'landlord') {
      if (startEarly !== true) {
        return NextResponse.json({ ok: false, message: 'Please check the highlighted fields.', errors: { startEarly: START_EARLY_ERROR } }, { status: 422 })
      }
      order.askedToStartAt = new Date().toISOString()
    }
    try {
      const started = await startPayment(order, price.total, retry, new URL(request.url).origin)
      if (started.ok) return NextResponse.json({ ok: true, payUrl: started.url, orderId: started.orderId })
      return started.reason === 'paid'
        ? alreadyPaid()
        : NextResponse.json({ ok: false, message: 'The card payment page could not be opened and nothing was charged. We have your order and will contact you about it.' }, { status: 502 })
    } catch (e) {
      console.error('Starting a card payment failed', e instanceof Error ? e.message : e)
      return NextResponse.json({ ok: false, message: 'The card payment could not be started. Please try again in a minute, or send it as a request instead.' }, { status: 502 })
    }
  }

  // They tried the card first: carry on with that order. If that fails the request is simply saved as a new one.
  const existing = retry ? await payLater(order, price.total, retry).catch(() => null) : null
  if (existing === 'paid') return alreadyPaid()
  const result = await takeIn(order, {
    subject: `Estimate request (${data.audience}${data.properties.length > 1 ? `, ${data.properties.length} properties` : ''}): ${names}`.slice(0, 200),
    replyTo: data.email,
    rows: [
      ['Audience', data.audience === 'agent' ? 'Letting or estate agent' : 'Private landlord'],
      ['Services', names],
      ['Price worked out', price.lines.length ? `${formatGBP(price.total)}\n${price.lines.map((l) => `${l.name}${l.detail ? ` (${l.detail})` : ''}: ${formatGBP(l.amount)}`).join('\n')}` : 'On request'],
      ['Name', data.name],
      ...(data.audience === 'agent'
        ? ([
            ['Company', data.company],
            ['Branch', data.branch],
            ['Landlord or client reference', data.reference],
          ] as [string, string][])
        : []),
      ['Email', data.email],
      ['Phone', data.phone],
      ...propertyRows,
      ['Preferred date', data.date],
      ['Notes', data.notes],
      ['Reminders and offers', marketing ? 'Yes' : 'Not agreed'],
    ],
  }, existing)
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true, number: result.number })
}
