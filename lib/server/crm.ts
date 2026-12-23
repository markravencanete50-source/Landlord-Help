import 'server-only'
import { createHash } from 'node:crypto'
import { cache } from 'react'
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import { FieldValue } from 'firebase-admin/firestore'
import { RENEWALS, addDays, addMonths, showDay, stageOf, stagesFor, suggestedServices, today } from '../crm'
import type { Activity, Contact, FollowUp, Order, OrderStatus } from '../crm'
import { getService } from '../services'
import { db } from './db'

const LIST_LIMIT = 1000
const orders = () => db().collection('orders')
const contacts = () => db().collection('contacts')
const followUps = () => db().collection('followups')
const now = () => new Date().toISOString()
const as = <T>(d: DocumentSnapshot) => ({ ...(d.data() as object), id: d.id }) as T

/** One contact per email address, so repeat customers are never duplicated. */
export function contactIdFor(email: string): string {
  return createHash('sha256').update(email.trim().toLowerCase()).digest('hex').slice(0, 24)
}

export type NewOrder = Pick<
  Order,
  'kind' | 'name' | 'email' | 'phone' | 'company' | 'branch' | 'reference' | 'audience' | 'services' | 'properties' | 'preferredDate' | 'notes'
> & { marketing: boolean; estimate?: number | null } & Pick<Order, 'lines' | 'payment' | 'askedToStartAt'>

export function log(tx: Transaction, contactId: string, by: string, text: string, orderId = '') {
  tx.set(contacts().doc(contactId).collection('activity').doc(), { at: now(), by, text, orderId })
}

/** Saves a request: a numbered order, and its contact (created or updated). `by` is the member of staff when it was added by hand. */
export async function saveOrder(input: NewOrder, by = 'Website'): Promise<{ id: string; number: string }> {
  const contactId = contactIdFor(input.email)
  const contactRef = contacts().doc(contactId)
  const counterRef = db().collection('meta').doc('orders')
  const orderRef = orders().doc()
  const at = now()
  const priced = input.services.map((id) => getService(id)?.price ?? null).filter((p): p is number => p !== null)
  const estimate = input.estimate !== undefined ? input.estimate : input.kind === 'order' && priced.length ? priced.reduce((a, b) => a + b, 0) * Math.max(1, input.properties.length) : null
  const stage = stageOf(input.kind, 'new')

  return db().runTransaction(async (tx) => {
    const [contact, counter] = await Promise.all([tx.get(contactRef), tx.get(counterRef)])
    const n = ((counter.get('last') as number) || 1000) + 1
    const number = `LH-${n}`
    const { marketing, ...fields } = input
    const order: Omit<Order, 'id'> = {
      ...fields,
      number,
      contactId,
      estimate,
      agreedPrice: null,
      visitDate: '',
      status: 'new',
      nextStep: input.payment === 'waiting' ? 'Waiting for the card payment' : stage.next,
      nextDue: today(),
      createdAt: at,
      updatedAt: at,
    }
    // Only real orders count as "bought"; interest shown on a trade form does not.
    const bought = input.kind === 'order' ? input.services : []
    tx.set(counterRef, { last: n })
    tx.set(orderRef, order)
    if (contact.exists) {
      // The form is public, so it can fill gaps but never overwrite details staff already hold, or undo a "no" to offers.
      const old = contact.data() as Contact
      tx.update(contactRef, {
        name: old.name || input.name,
        phone: old.phone || input.phone,
        company: old.company || input.company,
        type: old.type === 'agent' ? 'agent' : input.audience,
        orderCount: FieldValue.increment(1),
        lastOrderAt: at,
        ...(bought.length ? { services: FieldValue.arrayUnion(...bought) } : {}),
        ...(marketing && old.marketing === 'not-asked' ? { marketing: 'yes', marketingAt: at } : {}),
      })
    } else {
      const created: Omit<Contact, 'id'> = {
        name: input.name,
        email: input.email.trim().toLowerCase(),
        phone: input.phone,
        company: input.company,
        type: input.audience,
        marketing: marketing ? 'yes' : 'not-asked',
        marketingAt: marketing ? at : '',
        services: bought,
        orderCount: 1,
        notes: '',
        createdAt: at,
        lastOrderAt: at,
      }
      tx.set(contactRef, created)
    }
    const what = input.kind === 'message' ? 'Sent a message' : input.kind === 'trade' ? 'Asked for a trade account' : 'Placed an order'
    log(tx, contactId, by, `${by === 'Website' ? what : 'Order added by hand'} (${number})${marketing ? '. Ticked the box for reminders and offers' : ''}`, orderRef.id)
    return { id: orderRef.id, number }
  })
}

// ---- reading. cache(): the menu counts and the page share one read.
export const listOrders = cache(async (): Promise<Order[]> => {
  const snap = await orders().orderBy('createdAt', 'desc').limit(LIST_LIMIT).get()
  return snap.docs.map((d) => as<Order>(d))
})
export const listContacts = cache(async (): Promise<Contact[]> => {
  const snap = await contacts().orderBy('lastOrderAt', 'desc').limit(LIST_LIMIT).get()
  return snap.docs.map((d) => as<Contact>(d))
})
export const listOpenFollowUps = cache(async (): Promise<FollowUp[]> => {
  const snap = await followUps().where('status', '==', 'open').limit(LIST_LIMIT).get()
  const list = snap.docs.map((d) => as<FollowUp>(d)).sort((a, b) => a.due.localeCompare(b.due))
  // Only the ones shown on Today (due within a month) need their contact's current permission.
  const ids = Array.from(new Set(list.filter((f) => f.due <= addDays(today(), 30)).map((f) => f.contactId)))
  const people = ids.length ? await db().getAll(...ids.map((i) => contacts().doc(i)), { fieldMask: ['marketing'] }) : []
  const allowed = new Set(people.filter((d) => d.get('marketing') === 'yes').map((d) => d.id))
  return list.map((f) => ({ ...f, mayMarket: allowed.has(f.contactId) }))
})
export async function getOrder(id: string): Promise<Order | null> {
  const d = await orders().doc(id).get()
  return d.exists ? as<Order>(d) : null
}
export async function getContact(id: string) {
  const ref = contacts().doc(id)
  const [c, o, f, a] = await Promise.all([
    ref.get(),
    orders().where('contactId', '==', id).get(),
    followUps().where('contactId', '==', id).get(),
    ref.collection('activity').orderBy('at', 'desc').limit(100).get(),
  ])
  if (!c.exists) return null
  return {
    contact: as<Contact>(c),
    orders: o.docs.map((d) => as<Order>(d)).sort((x, y) => y.createdAt.localeCompare(x.createdAt)),
    followUps: f.docs.map((d) => ({ ...as<FollowUp>(d), mayMarket: c.get('marketing') === 'yes' })).sort((x, y) => x.due.localeCompare(y.due)),
    activity: a.docs.map((d) => as<Activity>(d)),
  }
}

// ---- changing
/** Moves an order on, sets the next step, and plans renewals and an offer once the job is complete. */
export async function setOrderStatus(id: string, status: OrderStatus, by: string): Promise<void> {
  const ref = orders().doc(id)
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists) return
    const order = as<Order>(snap)
    if (order.status === status || !stagesFor(order.kind).some((s) => s.id === status)) return
    const contact = await tx.get(contacts().doc(order.contactId))
    const plans = status === 'done' && order.kind === 'order' && contact.exists ? plannedFollowUps(order, as<Contact>(contact)) : []
    const existing = plans.length ? await tx.getAll(...plans.map((p) => followUps().doc(p.id))) : []
    const stage = stageOf(order.kind, status)
    const nextDue = !stage.next ? '' : status === 'booked' && order.visitDate ? order.visitDate : addDays(today(), stage.days)
    tx.update(ref, { status, nextStep: stage.next, nextDue, updatedAt: now() })
    plans.forEach(({ id: fid, ...f }, i) => {
      if (!existing[i].exists) tx.set(followUps().doc(fid), f)
    })
    log(tx, order.contactId, by, `${order.number} moved to "${stage.label}"`, id)
  })
}

function plannedFollowUps(order: Order, contact: Contact): FollowUp[] {
  const from = order.visitDate || today()
  const where = order.properties.length > 1 ? `${order.properties.length} properties` : order.properties[0]?.postcode ?? ''
  const base = { contactId: contact.id, contactName: contact.name, orderId: order.id, status: 'open' as const, outcome: '', createdAt: now() }
  const renewals = order.services
    .filter((s) => RENEWALS[s])
    .map((s) => ({
      ...base,
      id: `${order.id}-${s}`,
      serviceId: s,
      kind: 'renewal' as const,
      reason: `${RENEWALS[s].reason}${where ? ` (${where})` : ''}`,
      due: addMonths(from, RENEWALS[s].months),
    }))
  const offer = suggestedServices(Array.from(new Set([...contact.services, ...order.services])))[0]
  // An offer is only planned for someone who agreed to them. Everyone else just gets a "how did it go".
  const mayOffer = contact.marketing === 'yes' && offer
  return [
    ...renewals,
    {
      ...base,
      id: `${order.id}-offer`,
      serviceId: mayOffer ? offer.id : '',
      kind: mayOffer ? ('offer' as const) : ('manual' as const),
      reason: `Ask how ${order.number} went${mayOffer ? ` and offer ${offer.short}` : ''}`,
      due: addDays(today(), 14),
    },
  ]
}

export async function updateOrder(
  id: string,
  change: Pick<Order, 'nextStep' | 'nextDue' | 'visitDate' | 'agreedPrice'>,
  by: string,
): Promise<void> {
  const ref = orders().doc(id)
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists) return
    const o = as<Order>(snap)
    tx.update(ref, { ...change, updatedAt: now() })
    const notes: string[] = []
    if (change.agreedPrice !== o.agreedPrice && change.agreedPrice !== null) notes.push(`price agreed at £${change.agreedPrice}`)
    if (change.visitDate !== o.visitDate && change.visitDate) notes.push(`visit set for ${showDay(change.visitDate)}`)
    if (change.nextStep !== o.nextStep && change.nextStep) notes.push(`next step: ${change.nextStep}`)
    if (notes.length) log(tx, o.contactId, by, `${o.number}: ${notes.join(', ')}`, id)
  })
}

export async function addNote(contactId: string, text: string, by: string, orderId = ''): Promise<void> {
  await contacts().doc(contactId).collection('activity').add({ at: now(), by, text, orderId })
}

export async function updateContact(id: string, change: Pick<Contact, 'name' | 'phone' | 'company' | 'type' | 'marketing' | 'notes'>, by: string): Promise<void> {
  const ref = contacts().doc(id)
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists) return
    const old = as<Contact>(snap)
    const changed = change.marketing !== old.marketing
    tx.update(ref, { ...change, ...(changed ? { marketingAt: now() } : {}) })
    if (changed) log(tx, id, by, change.marketing === 'yes' ? 'Agreed to reminders and offers' : 'Reminders and offers turned off')
  })
}

export async function addFollowUp(contactId: string, reason: string, due: string, by: string): Promise<void> {
  const c = await contacts().doc(contactId).get()
  if (!c.exists) return
  const f: Omit<FollowUp, 'id'> = {
    contactId, contactName: c.get('name') as string, orderId: '', serviceId: '', kind: 'manual', reason, due, status: 'open', outcome: '', createdAt: now(),
  }
  await followUps().add(f)
  await addNote(contactId, `Follow-up planned for ${showDay(due)}: ${reason}`, by)
}

export async function finishFollowUp(id: string, outcome: string, by: string): Promise<void> {
  const ref = followUps().doc(id)
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists || snap.get('status') === 'done') return
    tx.update(ref, { status: 'done', outcome })
    log(tx, snap.get('contactId') as string, by, `Followed up: ${snap.get('reason')}${outcome ? `. ${outcome}` : ''}`, snap.get('orderId') as string)
  })
}

export async function moveFollowUp(id: string, due: string): Promise<void> {
  const ref = followUps().doc(id)
  if ((await ref.get()).exists) await ref.update({ due })
}

/** Removes a person completely: contact, history, orders and follow-ups. For data deletion requests. */
export async function deleteContact(id: string): Promise<void> {
  const [o, f] = await Promise.all([orders().where('contactId', '==', id).get(), followUps().where('contactId', '==', id).get()])
  const writer = db().bulkWriter()
  ;[...o.docs, ...f.docs].forEach((d) => writer.delete(d.ref))
  await writer.close()
  await db().recursiveDelete(contacts().doc(id))
}
