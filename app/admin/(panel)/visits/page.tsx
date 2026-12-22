import { OrderVisits } from '@/components/admin/OrderVisits'
import { PageHead } from '@/components/admin/parts'
import { addDays, today } from '@/lib/crm'
import type { Order } from '@/lib/crm'
import { listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

export default async function VisitsPage() {
  await requireAdmin()
  const now = today()
  const week = addDays(now, 7)
  const booked = (await listOrders()).filter((o) => o.kind === 'order' && o.status === 'booked').sort((a, b) => a.visitDate.localeCompare(b.visitDate))
  const groups: [string, (o: Order) => boolean][] = [
    ['Booked with no date yet', (o) => !o.visitDate],
    ['Date has passed: did it go ahead?', (o) => Boolean(o.visitDate) && o.visitDate < now],
    ['Today', (o) => o.visitDate === now],
    ['Next 7 days', (o) => o.visitDate > now && o.visitDate <= week],
    ['Later', (o) => o.visitDate > week],
  ]
  return (
    <>
      <PageHead title="Visits" sub="Every booked job, by date. Set the date on the order." />
      {booked.length ? (
        groups.map(([title, test]) => {
          const list = booked.filter(test)
          return list.length ? (
            <section key={title} className="adm-sec">
              <h2>{title}</h2>
              <OrderVisits orders={list} />
            </section>
          ) : null
        })
      ) : (
        <p className="adm-empty">No visits are booked. An order appears here once you move it to Booked.</p>
      )}
    </>
  )
}
