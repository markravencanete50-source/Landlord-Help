import { NextResponse } from 'next/server'
import { SERVICES, getService } from '@/lib/services'
import { parseQuote, normalisePostcode } from '@/lib/validation'
import { emailConfigured, sendLead, NOT_CONFIGURED_MESSAGE } from '@/lib/email'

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
  if (!emailConfigured()) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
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
  const result = await sendLead({
    subject: `Quote request (${data.audience}${data.properties.length > 1 ? `, ${data.properties.length} properties` : ''}): ${names}`.slice(0, 200),
    replyTo: data.email,
    rows: [
      ['Audience', data.audience === 'agent' ? 'Letting or estate agent' : 'Private landlord'],
      ['Services', names],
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
    ],
  })
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
