import { showDay, today } from '@/lib/crm'
import { listContacts } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { getService } from '@/lib/services'

export const dynamic = 'force-dynamic'

/** Quotes a cell, and stops a spreadsheet from running text that starts like a formula. */
const cell = (v: string | number) => {
  const s = String(v)
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`
}

export async function GET() {
  await requireAdmin()
  const rows = (await listContacts()).map((c) => [
    c.name, c.company, c.type, c.email, c.phone, c.services.map((s) => getService(s)?.short ?? s).join('; '), c.orderCount,
    showDay(c.createdAt), showDay(c.lastOrderAt), c.marketing === 'yes' ? 'Yes' : 'No',
  ])
  const head = ['Name', 'Company', 'Type', 'Email', 'Phone', 'Services ordered', 'Requests', 'First contact', 'Last request', 'Agreed to offers']
  const csv = '\uFEFF' + [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n')
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="landlord-help-contacts-${today()}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
