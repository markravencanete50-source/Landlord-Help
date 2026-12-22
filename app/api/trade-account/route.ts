import { NextResponse } from 'next/server'
import { SERVICES, getService } from '@/lib/services'
import { parseTrade } from '@/lib/validation'
import { NOT_CONFIGURED_MESSAGE } from '@/lib/email'
import { takeIn } from '@/lib/server/intake'
import { FORM_LIMIT, TOO_MANY_MESSAGE, allow } from '@/lib/server/limit'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 })
  }
  if (body && typeof body === 'object' && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true })
  }

  const { data, errors } = parseTrade(body, SERVICES.map((s) => s.id))
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: 'Please check the highlighted fields.', errors }, { status: 422 })
  }

  const names = data.services.map((id) => getService(id)?.name ?? id).join(', ')
  const marketing = (body as Record<string, unknown>).marketing === true
  if (!(await allow('form', ...FORM_LIMIT))) return NextResponse.json({ ok: false, message: TOO_MANY_MESSAGE }, { status: 429 })
  const result = await takeIn({
    kind: 'trade',
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    branch: `${data.branches} branches, ${data.properties} properties`,
    reference: '',
    audience: 'agent',
    services: data.services,
    properties: [],
    preferredDate: '',
    notes: data.notes,
    marketing,
  }, {
    subject: `Trade account request: ${data.company}`.slice(0, 200),
    replyTo: data.email,
    rows: [
      ['Company', data.company],
      ['Contact', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Properties managed', data.properties],
      ['Branches', data.branches],
      ['Services wanted', names],
      ['Notes', data.notes],
      ['Reminders and offers', marketing ? 'Yes' : 'Not agreed'],
    ],
  })
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true, number: result.number })
}
