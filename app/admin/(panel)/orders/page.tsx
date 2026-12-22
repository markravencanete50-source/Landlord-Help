import Link from 'next/link'
import { OrderTable } from '@/components/admin/parts'
import { isOpen } from '@/lib/crm'
import type { Order } from '@/lib/crm'
import { listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { getService } from '@/lib/services'

const FILTERS: [string, string, (o: Order) => boolean][] = [
  ['open', 'Open', isOpen],
  ['new', 'New', (o) => o.status === 'new'],
  ['quoted', 'Price sent', (o) => o.status === 'quoted' || o.status === 'contacted'],
  ['booked', 'Booked', (o) => o.status === 'booked'],
  ['report', 'Job done', (o) => o.status === 'report'],
  ['done', 'Completed', (o) => o.status === 'done'],
  ['cancelled', 'Cancelled', (o) => o.status === 'cancelled'],
  ['all', 'All', () => true],
]

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  await requireAdmin()
  const { status = 'open', q = '' } = await searchParams
  const all = await listOrders()
  const words = String(q).toLowerCase().split(/\s+/).filter(Boolean)
  const active = FILTERS.find(([id]) => id === status) ?? FILTERS[0]
  // A search looks through every order, whichever stage is selected.
  const list = all.filter((o) => {
    if (!words.length) return active[2](o)
    const text = `${o.number} ${o.name} ${o.email} ${o.phone} ${o.company} ${o.reference} ${o.properties.map((p) => `${p.postcode} ${p.address}`).join(' ')} ${o.services.map((s) => getService(s)?.name).join(' ')}`.toLowerCase()
    return words.every((w) => text.includes(w))
  })
  return (
    <>
      <h1>Orders</h1>
      <form className="adm-search" role="search">
        <input type="search" name="q" defaultValue={q} className="input" aria-label="Search orders" placeholder="Name, postcode, email or LH number" />
        <button type="submit" className="adm-btn adm-btn--main">Search</button>
        {words.length > 0 && <Link href="/admin/orders">Clear</Link>}
      </form>
      <nav className="adm-pills" aria-label="Stage">
        {FILTERS.map(([id, label, test]) => (
          <Link key={id} href={`/admin/orders?status=${id}`} aria-current={!words.length && id === active[0] ? 'page' : undefined}>
            {label} <span>{all.filter(test).length}</span>
          </Link>
        ))}
      </nav>
      {list.length ? <OrderTable orders={list} /> : <p className="adm-empty">{words.length ? 'No orders match that search.' : 'No orders at this stage.'}</p>}
    </>
  )
}
