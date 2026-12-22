import Link from 'next/link'
import type { ReactNode } from 'react'
import { Due, PageHead, Stats, serviceNames, placeOf } from '@/components/admin/parts'
import { addDays, isOpen, showDay, today } from '@/lib/crm'
import type { Order } from '@/lib/crm'
import { listOpenFollowUps, listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

const SHOWN = 6

type Line = { id: string; href: string; title: string; detail: string; due?: string }

function Card({ title, tone, lines, href, action, empty }: { title: string; tone: string; lines: Line[]; href: string; action: string; empty: string }) {
  return (
    <section className={`adm-card adm-card--${tone}`}>
      <h2>
        {title} <span>{lines.length}</span>
      </h2>
      {lines.length ? (
        <ul>
          {lines.slice(0, SHOWN).map((l) => (
            <li key={l.id}>
              <Link href={l.href}>
                <strong>{l.title}</strong>
                <span>{l.detail}</span>
                {l.due !== undefined && <Due day={l.due} />}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="adm-muted">{empty}</p>
      )}
      <Link href={href} className="adm-card__all">
        {lines.length > SHOWN ? `See all ${lines.length}` : action}
      </Link>
    </section>
  )
}

const line = (o: Order, detail: ReactNode = o.nextStep): Line => ({ id: o.id, href: `/admin/orders/${o.id}`, title: `${o.name}, ${o.number}`, detail: String(detail), due: o.nextDue })

export default async function TodayPage() {
  const me = await requireAdmin()
  const [orders, followUps] = await Promise.all([listOrders(), listOpenFollowUps()])
  const now = today()
  const hour = Number(new Date().toLocaleString('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Europe/London' }))
  const open = orders.filter(isOpen).sort((a, b) => a.nextDue.localeCompare(b.nextDue))
  const jobs = open.filter((o) => o.kind === 'order')
  const fresh = jobs.filter((o) => o.status === 'new')
  const steps = jobs.filter((o) => o.status !== 'new' && (!o.nextDue || o.nextDue <= now))
  const replies = open.filter((o) => o.kind !== 'order')
  const visits = jobs.filter((o) => o.status === 'booked' && o.visitDate >= now && o.visitDate <= addDays(now, 7)).sort((a, b) => a.visitDate.localeCompare(b.visitDate))
  const due = followUps.filter((f) => f.due <= now)
  const late = [...jobs.map((o) => o.nextDue), ...due.map((f) => f.due)].filter((d) => d && d < now).length
  return (
    <>
      <PageHead title={`Good ${hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}, ${me.name.split(' ')[0]}`} sub={new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' })}>
        <Link href="/admin/orders/new" className="adm-btn adm-btn--main">
          Add an order
        </Link>
      </PageHead>
      <Stats
        items={[
          { label: 'New orders', value: fresh.length, href: '/admin/orders?status=new' },
          { label: 'Open orders', value: jobs.length, href: '/admin/pipeline' },
          { label: 'Visits in the next 7 days', value: visits.length, href: '/admin/visits' },
          { label: 'Overdue', value: late, href: '#overdue', alert: late > 0 },
        ]}
      />
      <div className="adm-cards" id="overdue">
        <Card title="New orders" tone="blue" href="/admin/orders?status=new" action="All new orders" empty="No new orders waiting." lines={fresh.map((o) => line(o, [serviceNames(o.services), placeOf(o)].filter(Boolean).join(', ')))} />
        <Card title="Next steps due" tone="amber" href="/admin/pipeline" action="Open the pipeline" empty="Every open order is on track." lines={steps.map((o) => line(o))} />
        <Card title="Visits this week" tone="teal" href="/admin/visits" action="All visits" empty="No visits booked for the next 7 days." lines={visits.map((o) => ({ ...line(o, `${showDay(o.visitDate)}, ${serviceNames(o.services)}`), due: undefined }))} />
        <Card title="Messages and trade requests" tone="blue" href="/admin/messages" action="All messages" empty="Nobody is waiting for a reply." lines={replies.map((o) => line(o))} />
        <Card title="People to follow up" tone="amber" href="/admin/follow-ups" action="All follow-ups" empty="No follow-ups are due." lines={due.map((f) => ({ id: f.id, href: `/admin/contacts/${f.contactId}`, title: f.contactName, detail: f.reason, due: f.due }))} />
      </div>
    </>
  )
}
