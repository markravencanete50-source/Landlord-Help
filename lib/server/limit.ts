import 'server-only'
import { createHmac } from 'node:crypto'
import { headers } from 'next/headers'
import { db, dbConfigured } from './db'

/**
 * Counts attempts from one visitor in a time window and says whether this one is allowed. The address is kept only as
 * a keyed hash and removed once its window has passed. If the count cannot be read the visitor is let through:
 * a database problem must never cost a customer their order.
 */
export async function allow(what: 'form' | 'login', max: number, minutes: number): Promise<boolean> {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret || !dbConfigured()) return true
  // Vercel sets this header itself, so a visitor cannot choose it.
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim()
  if (!ip) return true
  const size = minutes * 60_000
  const slot = Math.floor(Date.now() / size)
  const limits = db().collection('limits')
  const ref = limits.doc(createHmac('sha256', secret).update(`${what}|${ip}|${slot}`).digest('hex').slice(0, 40))
  try {
    const count = await db().runTransaction(async (tx) => {
      const n = (((await tx.get(ref)).get('n') as number) || 0) + 1
      if (n <= max + 1) tx.set(ref, { n, until: (slot + 1) * size })
      return n
    })
    if (count === 1) {
      const old = await limits.where('until', '<', Date.now()).limit(20).get()
      await Promise.all(old.docs.map((d) => d.ref.delete()))
    }
    return count <= max
  } catch (e) {
    console.error('Counting attempts failed', e instanceof Error ? e.message : e)
    return true
  }
}

export const FORM_LIMIT = [20, 60] as const
export const TOO_MANY_MESSAGE = 'We have had a lot of requests from this connection. Your answers are still here, so please try again in an hour.'
