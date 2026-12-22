import Link from 'next/link'
import type { ReactNode } from 'react'
import { logoutAction } from '@/app/admin/actions'
import { AdminNav } from '@/components/admin/AdminNav'
import { isOpen, today } from '@/lib/crm'
import { listOpenFollowUps, listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

export const dynamic = 'force-dynamic'

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const me = await requireAdmin()
  const [orders, followUps] = await Promise.all([listOrders(), listOpenFollowUps()])
  const open = (kind: string) => orders.filter((o) => o.kind === kind && isOpen(o)).length
  const counts = {
    '/admin/orders': open('order'),
    '/admin/messages': open('message'),
    '/admin/trade': open('trade'),
    '/admin/visits': orders.filter((o) => o.status === 'booked').length,
    '/admin/follow-ups': followUps.filter((f) => f.due <= today()).length,
  }
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="adm-me">
          <Link href="/admin" className="adm-logo">
            Landlord <span>Help</span>
          </Link>
          <p title={me.email}>
            <strong>{me.name}</strong>
            {me.email}
          </p>
          <form action={logoutAction}>
            <button type="submit">Sign out</button>
          </form>
        </div>
        <AdminNav counts={counts} />
      </aside>
      <main className="adm-page">{children}</main>
    </div>
  )
}
