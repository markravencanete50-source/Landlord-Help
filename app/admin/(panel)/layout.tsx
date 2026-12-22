import Link from 'next/link'
import type { ReactNode } from 'react'
import { logoutAction } from '@/app/admin/actions'
import { AdminNav } from '@/components/admin/AdminNav'
import { requireAdmin } from '@/lib/server/session'

export const dynamic = 'force-dynamic'

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const me = await requireAdmin()
  return (
    <>
      <header className="adm-head">
        <div>
          <Link href="/admin" className="adm-logo">
            Landlord Help
          </Link>
          <AdminNav />
          <form action={logoutAction}>
            <span>{me.name}</span>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </header>
      <div className="adm-page">{children}</div>
    </>
  )
}
