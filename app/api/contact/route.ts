import { NextResponse } from 'next/server'
import { isEmail } from '@/lib/validation'
import { NOT_CONFIGURED_MESSAGE } from '@/lib/email'
import { takeIn } from '@/lib/server/intake'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 })
  }
  if (body.website) return NextResponse.json({ ok: true })

  const s = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const name = s(body.name, 120)
  const email = s(body.email, 254)
  const message = s(body.message, 4000)
  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Enter your name.'
  if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (message.length < 5) errors.message = 'Write a short message.'
  if (body.consent !== true) errors.consent = 'Please tick to agree before sending.'
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: 'Please check the highlighted fields.', errors }, { status: 422 })
  }
  const result = await takeIn({
    kind: 'message',
    name,
    email,
    phone: '',
    company: '',
    branch: '',
    reference: '',
    audience: 'landlord',
    services: [],
    properties: [],
    preferredDate: '',
    notes: message,
    marketing: body.marketing === true,
  }, {
    subject: `Website message from ${name}`.slice(0, 200),
    replyTo: email,
    rows: [
      ['Name', name],
      ['Email', email],
      ['Message', message],
    ],
  })
  if (!result.ok) return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
  return NextResponse.json({ ok: true, number: result.number })
}
