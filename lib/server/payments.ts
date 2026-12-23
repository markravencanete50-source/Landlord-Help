import 'server-only'
import { FieldValue } from 'firebase-admin/firestore'
import { emailConfigured, sendLead } from '../email'
import { absoluteUrl } from '../config'
import { stageOf, today } from '../crm'
import type { Order } from '../crm'
import { formatGBP } from '../pricing'
import { log, saveOrder } from './crm'
import type { NewOrder } from './crm'
import { db } from './db'
import { closeSession, createSession, readSession } from './stripe'
import type { Session } from './stripe'

const orderRef = (id: string) => db().collection('orders').doc(id)
const ID = /^[A-Za-z0-9]{20}$/

export type StartResult = { ok: true; url: string; orderId: string } | { ok: false; reason: 'paid' | 'failed' }

/**
 * Saves the order as waiting for payment and opens Stripe's payment page for it. `retry` is the order from an earlier try
 * in the same browser: that one is reused, and its old payment page closed, so nobody ends up with two orders or pays twice.
 */
export async function startPayment(input: NewOrder, total: number, retry: unknown, origin: string): Promise<StartResult> {
  let saved: { id: string; number: string } | null = null
  if (typeof retry === 'string' && ID.test(retry)) {
    const old = await reopen(retry, input, total)
    if (old === 'paid') return { ok: false, reason: 'paid' }
    saved = old
  }
  saved ??= await saveOrder({ ...input, payment: 'waiting' })
  const { id, number } = saved
  try {
    const several = input.properties.length > 1
    const session = await createSession({
      orderId: id,
      number,
      email: input.email,
      lines: (input.lines ?? []).map((l) => ({
        name: l.name,
        amount: l.amount,
        detail: [several ? `Property ${l.property + 1}: ${input.properties[l.property].postcode}` : input.properties[0].postcode, l.detail].filter(Boolean).join('. '),
      })),
      successUrl: `${origin}/quote/paid?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/quote?cancelled=1`,
    })
    if (!session.url?.startsWith('https://') && !process.env.FIRESTORE_EMULATOR_HOST) throw new Error('Stripe gave no payment page')
    await orderRef(id).update({ stripeSession: session.id })
    return { ok: true, url: session.url as string, orderId: id }
  } catch (e) {
    console.error('Opening the card payment failed', number, e instanceof Error ? e.message : e)
    // Kept as an order: the customer still wants the work.
    await orderRef(id).update({ payment: 'failed', nextStep: 'Card payment did not open. Contact them to confirm the price and date', nextDue: today() })
    return { ok: false, reason: 'failed' }
  }
}

/** Someone who came back from the payment page and chose to send a request instead: the same order carries on, without a payment. */
export async function payLater(input: NewOrder, total: number, retry: unknown): Promise<{ id: string; number: string } | 'paid' | null> {
  if (typeof retry !== 'string' || !ID.test(retry)) return null
  const o = await reopen(retry, input, total)
  if (o && o !== 'paid') await orderRef(o.id).update({ payment: FieldValue.delete(), nextStep: stageOf('order', 'new').next })
  return o
}

async function reopen(id: string, input: NewOrder, total: number): Promise<{ id: string; number: string } | 'paid' | null> {
  const snap = await orderRef(id).get()
  const o = snap.data() as Order | undefined
  if (!o || o.email.toLowerCase() !== input.email.toLowerCase() || !o.payment) return null
  if (o.payment === 'paid') return 'paid'
  if (!['waiting', 'failed', 'expired'].includes(o.payment) || o.status !== 'new') return null
  const session = o.stripeSession
  if (session) {
    await orderRef(id).update({ stripeSession: '' })
    try {
      await closeSession(session)
    } catch {
      // It could not be closed because it is already finished: paid, or timed out.
      const now = await readSession(session)
      if (now.status === 'complete') {
        await settle(now)
        return 'paid'
      }
      if (now.status !== 'expired') throw new Error('The earlier payment page is still open')
    }
  }
  const { services, properties, phone, name, company, branch, reference, audience, preferredDate, notes, lines, askedToStartAt } = input
  await orderRef(id).update({
    services, properties, phone, name, company, branch, reference, audience, preferredDate, notes, lines: lines ?? [],
    askedToStartAt: askedToStartAt ?? FieldValue.delete(),
    estimate: total, payment: 'waiting', nextStep: 'Waiting for the card payment', nextDue: today(), updatedAt: new Date().toISOString(),
  })
  return { id, number: o.number }
}

/** Records a finished payment. Stripe's message and the thank-you page can both call this, any number of times: it counts once. */
export async function settle(session: Session): Promise<Order | null> {
  const id = session.metadata?.orderId ?? ''
  if (session.metadata?.site !== 'landlord-help' || !ID.test(id)) return null
  const ref = orderRef(id)
  const { order, first } = await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists) return { order: null, first: false }
    const o = { ...(snap.data() as Order), id }
    if (session.payment_status !== 'paid') return { order: o, first: false }
    const amount = (session.amount_total ?? 0) / 100
    const intent = session.payment_intent ?? ''
    if (o.stripePayment) {
      if (intent && o.stripePayment !== intent && !o.extraPayments?.includes(intent)) {
        tx.update(ref, { extraPayments: [...(o.extraPayments ?? []), intent], nextStep: 'They paid twice. Refund one payment in Stripe', nextDue: today() })
        log(tx, o.contactId, 'Stripe', `${o.number}: a second card payment of ${formatGBP(amount)} arrived`, id)
      }
      return { order: o, first: false }
    }
    // A payment made with Stripe's test cards moves no money, so it never counts as paid.
    const real = session.livemode
    const change = {
      payment: real ? ('paid' as const) : ('test' as const),
      stripeSession: session.id,
      stripePayment: intent,
      updatedAt: new Date().toISOString(),
      nextStep: real ? 'Paid by card. Confirm the date with the customer' : 'Test payment only, no money was taken',
      nextDue: today(),
      ...(real ? { amountPaid: amount, paidAt: new Date().toISOString(), agreedPrice: amount, ...(o.status === 'cancelled' ? { status: 'new' as const } : {}) } : {}),
    }
    tx.update(ref, change)
    log(tx, o.contactId, 'Stripe', real ? `${o.number}: paid ${formatGBP(amount)} by card` : `${o.number}: test payment of ${formatGBP(amount)}, no money taken`, id)
    return { order: { ...o, ...change }, first: real }
  })
  if (order && first && emailConfigured()) {
    await sendLead({
      subject: `${order.number} PAID ${formatGBP(order.amountPaid ?? 0)}: ${order.name}`,
      replyTo: order.email,
      rows: [
        ['Order', order.number],
        ['Open it', absoluteUrl(`/admin/orders/${id}`)],
        ['Paid', formatGBP(order.amountPaid ?? 0)],
        ['Services', (order.lines ?? []).map((l) => `${l.name}${l.detail ? ` (${l.detail})` : ''}`).join('\n')],
        ['Name', order.name],
        ['Email', order.email],
        ['Phone', order.phone],
        ['Property', order.properties.map((p) => `${p.address}, ${p.postcode}`).join('\n')],
        ['Preferred date', order.preferredDate],
        ['Notes', order.notes],
      ],
    })
  }
  return order
}

/** The payment page timed out. The order stays, as someone to get back to. */
export async function abandon(session: Session): Promise<void> {
  const id = session.metadata?.orderId ?? ''
  if (session.metadata?.site !== 'landlord-help' || !ID.test(id)) return
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(orderRef(id))
    const o = snap.data() as Order | undefined
    // A page closed because they tried again is not the current one, so it is ignored.
    if (!o || o.payment !== 'waiting' || o.stripeSession !== session.id) return
    tx.update(snap.ref, { payment: 'expired', nextStep: 'They did not finish paying. Ask if they still want it', nextDue: today(), updatedAt: new Date().toISOString() })
    log(tx, o.contactId, 'Stripe', `${o.number}: card payment not finished, nothing was charged`, id)
  })
}

export async function refunded(charge: { payment_intent?: string | null; amount_refunded?: number; refunded?: boolean }): Promise<void> {
  if (!charge.payment_intent) return
  const orders = db().collection('orders')
  const [main, extra] = await Promise.all([
    orders.where('stripePayment', '==', charge.payment_intent).limit(1).get(),
    orders.where('extraPayments', 'array-contains', charge.payment_intent).limit(1).get(),
  ])
  const found = main.docs[0] ?? extra.docs[0]
  if (!found) return
  const back = (charge.amount_refunded ?? 0) / 100
  await db().runTransaction(async (tx) => {
    const o = (await tx.get(found.ref)).data() as Order | undefined
    if (!o || o.payment === 'test') return
    if (main.empty) {
      const text = `${o.number}: the second payment was refunded (${formatGBP(back)})`
      log(tx, o.contactId, 'Stripe', text, found.id)
      return
    }
    if ((o.amountRefunded ?? 0) >= back) return
    tx.update(found.ref, { payment: charge.refunded ? 'refunded' : 'part-refunded', amountRefunded: back, updatedAt: new Date().toISOString() })
    log(tx, o.contactId, 'Stripe', `${o.number}: ${formatGBP(back)} refunded in total`, found.id)
  })
}
