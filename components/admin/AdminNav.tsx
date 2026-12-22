'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ITEMS = [
  ['/admin', 'Today'],
  ['/admin/orders', 'Orders'],
  ['/admin/contacts', 'Contacts'],
]

export function AdminNav() {
  const path = usePathname()
  return (
    <nav aria-label="Admin">
      {ITEMS.map(([href, label]) => (
        <Link key={href} href={href} aria-current={(href === '/admin' ? path === href : path.startsWith(href)) ? 'page' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
