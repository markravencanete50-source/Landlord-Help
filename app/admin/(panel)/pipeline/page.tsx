import Link from 'next/link'
import { Board } from '@/components/admin/Board'
import type { BoardCard } from '@/components/admin/Board'
import { PageHead, placeOf, priceOf, serviceNames } from '@/components/admin/parts'
import { addDays, today } from '@/lib/crm'
import { listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

export default async function PipelinePage() {
  await requireAdmin()
  const now = today()
  const since = addDays(now, -30)
  const cards: BoardCard[] = (await listOrders())
    // Completed orders stay on the board for 30 days, then live under Orders.
    .filter((o) => o.kind === 'order' && o.status !== 'cancelled' && (o.status !== 'done' || o.updatedAt.slice(0, 10) >= since))
    .sort((a, b) => (a.nextDue || '9').localeCompare(b.nextDue || '9'))
    .map((o) => ({ id: o.id, number: o.number, name: o.name, company: o.company, services: serviceNames(o.services), place: placeOf(o), price: priceOf(o), status: o.status, due: o.nextDue, late: Boolean(o.nextDue) && o.nextDue < now }))
  return (
    <>
      <PageHead title="Pipeline" sub="Drag an order to its next stage, or use Move to on the card.">
        <Link href="/admin/orders/new" className="adm-btn adm-btn--main">
          Add an order
        </Link>
      </PageHead>
      <Board cards={cards} />
    </>
  )
}
