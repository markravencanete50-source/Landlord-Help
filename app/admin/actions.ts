'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Contact, OrderStatus } from '@/lib/crm'
import { addFollowUp, addNote, deleteContact, finishFollowUp, moveFollowUp, setOrderStatus, updateContact, updateOrder } from '@/lib/server/crm'
import { requireAdmin, signIn, signOut } from '@/lib/server/session'

const text = (f: FormData, k: string, max = 500) => String(f.get(k) ?? '').trim().slice(0, max)
const day = (f: FormData, k: string) => (/^\d{4}-\d{2}-\d{2}$/.test(text(f, k)) ? text(f, k) : '')
const ID = /^[A-Za-z0-9_-]{6,80}$/
const id = (f: FormData, k = 'id') => {
  const v = text(f, k)
  if (!ID.test(v)) throw new Error('Unknown record')
  return v
}
const refresh = () => revalidatePath('/admin', 'layout')

export async function loginAction(_: string, f: FormData): Promise<string> {
  const result = await signIn(text(f, 'email', 254), String(f.get('password') ?? ''))
  if (result === 'ok') redirect('/admin')
  if (result === 'slow-down') return 'Too many attempts. Wait a few minutes and try again.'
  if (result === 'unavailable') return 'Sign in is not available right now. Try again shortly.'
  return 'That email and password do not match an admin account.'
}

export async function logoutAction() {
  await signOut()
  redirect('/admin/login')
}

export async function statusAction(f: FormData) {
  const me = await requireAdmin()
  await setOrderStatus(id(f), text(f, 'status', 20) as OrderStatus, me.name)
  refresh()
}

export async function orderAction(f: FormData) {
  const me = await requireAdmin()
  const price = Number(text(f, 'agreedPrice', 12))
  await updateOrder(
    id(f),
    {
      nextStep: text(f, 'nextStep', 200),
      nextDue: day(f, 'nextDue'),
      visitDate: day(f, 'visitDate'),
      agreedPrice: text(f, 'agreedPrice') !== '' && Number.isFinite(price) && price >= 0 ? Math.round(price * 100) / 100 : null,
    },
    me.name,
  )
  // "Move to ..." sits in the same form, so nothing typed is lost when the order moves on.
  const status = text(f, 'status', 20)
  if (status) await setOrderStatus(id(f), status as OrderStatus, me.name)
  refresh()
}

export async function noteAction(f: FormData) {
  const me = await requireAdmin()
  const note = text(f, 'note', 2000)
  if (note) await addNote(id(f, 'contactId'), note, me.name, text(f, 'orderId', 80))
  refresh()
}

export async function contactAction(f: FormData) {
  const me = await requireAdmin()
  const marketing = text(f, 'marketing')
  await updateContact(
    id(f),
    {
      name: text(f, 'name', 120),
      phone: text(f, 'phone', 40),
      company: text(f, 'company', 160),
      type: text(f, 'type') === 'agent' ? 'agent' : 'landlord',
      marketing: (['yes', 'no', 'not-asked'].includes(marketing) ? marketing : 'no') as Contact['marketing'],
      notes: text(f, 'notes', 4000),
    },
    me.name,
  )
  refresh()
}

export async function followUpAction(f: FormData) {
  const me = await requireAdmin()
  const due = day(f, 'due')
  const reason = text(f, 'reason', 200)
  if (due && reason) await addFollowUp(id(f, 'contactId'), reason, due, me.name)
  refresh()
}

export async function finishFollowUpAction(f: FormData) {
  const me = await requireAdmin()
  await finishFollowUp(id(f), text(f, 'outcome', 500), me.name)
  refresh()
}

export async function moveFollowUpAction(f: FormData) {
  await requireAdmin()
  const due = day(f, 'due')
  if (due) await moveFollowUp(id(f), due)
  refresh()
}

export async function deleteContactAction(f: FormData) {
  await requireAdmin()
  await deleteContact(id(f))
  refresh()
  redirect('/admin/contacts')
}
