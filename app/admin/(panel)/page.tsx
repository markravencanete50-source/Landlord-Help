import Link from 'next/link'
import { FollowUpItem, OrderTable } from '@/components/admin/parts'
import { addDays, isOpen, today } from '@/lib/crm'
import { listOpenFollowUps, listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

export default async function TodayPage() {
  await requireAdmin()
  const [orders, followUps] = await Promise.all([listOrders(), listOpenFollowUps()])
  const now = today()
  const open = orders.filter(isOpen)
  const due = open.filter((o) => !o.nextDue || o.nextDue <= now).sort((a, b) => a.nextDue.localeCompare(b.nextDue))
  const dueFollowUps = followUps.filter((f) => f.due <= now)
  const soon = followUps.filter((f) => f.due > now && f.due <= addDays(now, 30))
  const figures: [string, number, string][] = [
    ['New', orders.filter((o) => o.status === 'new').length, '/admin/orders?status=new'],
    ['Open orders', open.length, '/admin/orders?status=open'],
    ['Next steps due', due.length, '#due'],
    ['Follow-ups due', dueFollowUps.length, '#followups'],
  ]
  return (
    <>
      <h1>Today</h1>
      <ul className="adm-figures">
        {figures.map(([label, n, href]) => (
          <li key={label}>
            <Link href={href}>
              <strong>{n}</strong> {label}
            </Link>
          </li>
        ))}
      </ul>
      <section id="due">
        <h2>Orders that need something from you</h2>
        {due.length ? <OrderTable orders={due} /> : <p className="adm-empty">Nothing is due. New orders appear here as soon as they come in.</p>}
      </section>
      <section id="followups">
        <h2>People to follow up</h2>
        {dueFollowUps.length ? (
          <ul className="adm-list">
            {dueFollowUps.map((f) => (
              <FollowUpItem key={f.id} f={f} showContact />
            ))}
          </ul>
        ) : (
          <p className="adm-empty">No follow-ups are due. They are planned for you when an order is completed.</p>
        )}
      </section>
      {soon.length > 0 && (
        <section>
          <h2>Coming up in the next 30 days</h2>
          <ul className="adm-list">
            {soon.map((f) => (
              <FollowUpItem key={f.id} f={f} showContact />
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
