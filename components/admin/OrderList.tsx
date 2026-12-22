import Link from 'next/link'
import { isOpen, stagesFor } from '@/lib/crm'
import type { Order, OrderKind } from '@/lib/crm'
import { listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { getService } from '@/lib/services'
import { OrderTable, PageHead, Search, Tabs } from './parts'

export type ListParams = Promise<{ status?: string; q?: string }>

const textOf = (o: Order) =>
  `${o.number} ${o.name} ${o.email} ${o.phone} ${o.company} ${o.reference} ${o.notes} ${o.properties.map((p) => `${p.postcode} ${p.address}`).join(' ')} ${o.services.map((s) => getService(s)?.name).join(' ')}`.toLowerCase()

/** Orders, Messages and Trade accounts are the same screen for a different kind of request. */
export async function OrderList({ kind, path, title, sub, empty, params }: { kind: OrderKind; path: string; title: string; sub: string; empty: string; params: ListParams }) {
  await requireAdmin()
  const { status = 'open', q = '' } = await params
  const all = (await listOrders()).filter((o) => o.kind === kind)
  const words = String(q).toLowerCase().split(/\s+/).filter(Boolean)
  const tabs: [string, string, (o: Order) => boolean][] = [
    ['open', 'Open', isOpen],
    ...stagesFor(kind).map((s): [string, string, (o: Order) => boolean] => [s.id, s.label, (o) => o.status === s.id]),
    ['all', 'All', () => true],
  ]
  const active = tabs.find(([id]) => id === status) ?? tabs[0]
  // A search looks through every one, whichever stage is selected.
  const list = all.filter((o) => (words.length ? words.every((w) => textOf(o).includes(w)) : active[2](o)))
  return (
    <>
      <PageHead title={title} sub={sub}>
        {kind === 'order' && (
          <Link href="/admin/orders/new" className="adm-btn adm-btn--main">
            Add an order
          </Link>
        )}
      </PageHead>
      <Search path={path} q={String(q)} placeholder="Name, postcode, email or LH number" />
      <Tabs label="Stage" items={tabs.map(([id, text, test]) => ({ href: `${path}?status=${id}`, text, count: all.filter(test).length, on: !words.length && id === active[0] }))} />
      {list.length ? <OrderTable orders={list} kind={kind} /> : <p className="adm-empty">{words.length ? 'Nothing matches that search.' : empty}</p>}
    </>
  )
}
