import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { db, dbConfigured } from './db'
import { allow } from './limit'

const COOKIE = 'lh_admin'
const HOURS = 12

export type Admin = { email: string; name: string }

function secret(): string {
  const s = process.env.ADMIN_SESSION_SECRET
  if (!s || s.length < 32) throw new Error('ADMIN_SESSION_SECRET must be set to at least 32 characters.')
  return s
}

const sign = (body: string) => createHmac('sha256', secret()).update(body).digest('base64url')

export function adminConfigured(): boolean {
  return dbConfigured() && Boolean(process.env.FIREBASE_API_KEY && (process.env.ADMIN_SESSION_SECRET?.length ?? 0) >= 32)
}

/** An account only counts as an admin while admins/{email} exists and is active, whatever Firebase Auth says. */
async function findAdmin(email: string, since = Infinity): Promise<Admin | null> {
  const doc = await db().collection('admins').doc(email).get()
  if (!doc.exists || doc.get('active') !== true) return null
  // Signing out ends every session started before it, so a copied cookie stops working too.
  if (since <= ((doc.get('signedOutAt') as number) || 0)) return null
  return { email, name: (doc.get('name') as string) || email }
}

/** Checks the password with Firebase Auth and, for an active admin, starts a session. */
export async function signIn(emailRaw: string, password: string): Promise<'ok' | 'wrong' | 'slow-down' | 'unavailable'> {
  if (!(await allow('login', 10, 15))) return 'slow-down'
  const email = emailRaw.trim().toLowerCase()
  const host = process.env.FIREBASE_AUTH_EMULATOR_HOST
  const base = host ? `http://${host}/identitytoolkit.googleapis.com` : 'https://identitytoolkit.googleapis.com'
  try {
    const res = await fetch(`${base}/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
      cache: 'no-store',
    })
    const json = (await res.json()) as { error?: { message?: string } }
    if (!res.ok) {
      const code = json.error?.message ?? ''
      if (code.startsWith('TOO_MANY_ATTEMPTS')) return 'slow-down'
      return res.status >= 500 ? 'unavailable' : 'wrong'
    }
    const admin = await findAdmin(email)
    if (!admin) return 'wrong'
  } catch {
    return 'unavailable'
  }
  const body = Buffer.from(JSON.stringify({ email, exp: Date.now() + HOURS * 3600_000 })).toString('base64url')
  const jar = await cookies()
  jar.set(COOKIE, `${body}.${sign(body)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' && !host,
    sameSite: 'lax',
    path: '/admin',
    maxAge: HOURS * 3600,
  })
  return 'ok'
}

// ---- trying out card payments with a Stripe test key. The admin cookie is only sent to /admin, so the order form needs its own.
const TRY = 'lh_try'

export async function startTrying(): Promise<void> {
  const exp = String(Date.now() + 2 * 3600_000)
  const jar = await cookies()
  jar.set(TRY, `${exp}.${sign(`try|${exp}`)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production' && !process.env.FIRESTORE_EMULATOR_HOST, sameSite: 'lax', path: '/', maxAge: 2 * 3600,
  })
}

export async function isTrying(): Promise<boolean> {
  const [exp, mac] = ((await cookies()).get(TRY)?.value ?? '').split('.')
  if (!exp || !mac || !(Number(exp) > Date.now())) return false
  const want = Buffer.from(sign(`try|${exp}`))
  const got = Buffer.from(mac)
  return got.length === want.length && timingSafeEqual(got, want)
}

export async function signOut(): Promise<void> {
  const me = await currentAdmin()
  if (me) await db().collection('admins').doc(me.email).update({ signedOutAt: Date.now() })
  const jar = await cookies()
  jar.set(COOKIE, '', { path: '/admin', maxAge: 0 })
  jar.set(TRY, '', { path: '/', maxAge: 0 })
}

export const currentAdmin = cache(async (): Promise<Admin | null> => {
  if (!adminConfigured()) return null
  const raw = (await cookies()).get(COOKIE)?.value
  if (!raw) return null
  const [body, mac] = raw.split('.')
  if (!body || !mac) return null
  const good = Buffer.from(sign(body))
  const given = Buffer.from(mac)
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null
  try {
    const { email, exp } = JSON.parse(Buffer.from(body, 'base64url').toString()) as { email: string; exp: number }
    if (typeof exp !== 'number' || exp < Date.now()) return null
    return await findAdmin(email, exp - HOURS * 3600_000)
  } catch {
    return null
  }
})

/** Every admin page, action and download calls this first. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await currentAdmin()
  if (!admin) redirect('/admin/login')
  return admin
}
