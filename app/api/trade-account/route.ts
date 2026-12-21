import { NextResponse } from 'next/server'
import { SERVICES, getService } from '@/lib/services'
import { parseTrade } from '@/lib/validation'
import { emailConfigured, sendLead, NOT_CONFIGURED_MESSAGE } from '@/lib/email'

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
  if (!emailConfigured()) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
  }

  const names = data.services.map((id) => getService(id)?.name ?? id).join(', ')
  const result = await sendLead({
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
    ],
  })
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
