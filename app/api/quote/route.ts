import { NextResponse } from 'next/server'
import { SERVICES, getService } from '@/lib/services'
import { parseQuote, normalisePostcode } from '@/lib/validation'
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
  const result = await takeIn({
    kind: 'order',
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    branch: data.branch,
    reference: data.reference,
    audience: data.audience,
    services: data.services,
    properties: data.properties.map((p) => ({ ...p, postcode: normalisePostcode(p.postcode) })),
    preferredDate: data.date,
    notes: data.notes,
    marketing,
  }, {
    subject: `Estimate request (${data.audience}${data.properties.length > 1 ? `, ${data.properties.length} properties` : ''}): ${names}`.slice(0, 200),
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
      ['Reminders and offers', marketing ? 'Yes' : 'Not agreed'],
    ],
  })
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: NOT_CONFIGURED_MESSAGE }, { status: 503 })
  }
  return NextResponse.json({ ok: true, number: result.number })
}
