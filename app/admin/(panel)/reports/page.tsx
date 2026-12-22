import { PageHead, Stats } from '@/components/admin/parts'
import { isOpen, today } from '@/lib/crm'
import type { Order } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { listContacts, listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { getService } from '@/lib/services'

const value = (list: Order[]) => list.reduce((sum, o) => sum + (o.agreedPrice ?? 0), 0)
const ukMonth = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Europe/London' }).slice(0, 7)

export default async function ReportsPage() {
  await requireAdmin()
  const [all, people] = await Promise.all([listOrders(), listContacts()])
  const orders = all.filter((o) => o.kind === 'order')
  const done = orders.filter((o) => o.status === 'done')
  const [y, m] = today().split('-').map(Number)
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - i, 1))
    const list = orders.filter((o) => ukMonth(o.createdAt) === d.toISOString().slice(0, 7))
    const finished = list.filter((o) => o.status === 'done')
    return { name: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }), received: list.length, done: finished.length, value: value(finished) }
  })
  const times = new Map<string, number>()
  orders.filter((o) => o.status !== 'cancelled').forEach((o) => o.services.forEach((s) => times.set(s, (times.get(s) ?? 0) + 1)))
  const services = Array.from(times).sort((a, b) => b[1] - a[1])
  const most = services[0]?.[1] ?? 1
  return (
    <>
      <PageHead title="Reports" sub="Money is the agreed price on each order. Orders with no agreed price count as nothing." />
      <Stats
        items={[
          { label: 'Completed work', value: formatGBP(value(done)) },
          { label: 'Agreed, still open', value: formatGBP(value(orders.filter(isOpen))) },
          { label: 'Orders in total', value: orders.length },
          { label: 'Customers who came back', value: people.filter((c) => c.orderCount > 1).length },
        ]}
      />
      <section className="adm-sec">
        <h2>Last 6 months, by the month the order came in</h2>
        <div className="adm-tablebox">
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">Orders</th>
                <th scope="col">Completed</th>
                <th scope="col">Completed value</th>
              </tr>
            </thead>
            <tbody>
              {months.map((r) => (
                <tr key={r.name}>
                  <td className="is-head">{r.name}</td>
                  <td data-label="Orders">{r.received}</td>
                  <td data-label="Completed">{r.done}</td>
                  <td data-label="Completed value">{formatGBP(r.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="adm-sec">
        <h2>Most ordered services</h2>
        {services.length ? (
          <ul className="adm-box adm-bars">
            {services.map(([id, n]) => (
              <li key={id}>
                <span>{getService(id)?.name ?? id}</span>
                <i style={{ width: `${(n / most) * 100}%` }} />
                <strong>{n}</strong>
              </li>
            ))}
          </ul>
        ) : (
          <p className="adm-empty">This fills in as orders arrive.</p>
        )}
      </section>
    </>
  )
}
