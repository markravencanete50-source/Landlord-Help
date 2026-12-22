'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

export type NavCounts = Partial<Record<string, number>>

// Same shape as the House of Lettings menu: the daily screens first, then groups.
const GROUPS: { title: string; items: [href: string, label: string][] }[] = [
  { title: '', items: [['/admin', 'Today'], ['/admin/pipeline', 'Pipeline']] },
  { title: 'Sales', items: [['/admin/orders', 'Orders'], ['/admin/messages', 'Messages'], ['/admin/trade', 'Trade accounts'], ['/admin/visits', 'Visits'], ['/admin/payments', 'Payments']] },
  { title: 'Customers', items: [['/admin/contacts', 'All contacts'], ['/admin/contacts?show=landlord', 'Landlords'], ['/admin/contacts?show=agent', 'Agents'], ['/admin/follow-ups', 'Follow-ups']] },
  { title: 'Business', items: [['/admin/reports', 'Reports']] },
]

export function AdminNav({ counts }: { counts: NavCounts }) {
  const path = usePathname()
  const show = useSearchParams().get('show')
  const nav = useRef<HTMLElement>(null)
  // On a phone the menu is a sideways strip, so bring the current page into view.
  useEffect(() => {
    const bring = () => {
      const strip = nav.current
      const on = strip?.querySelector<HTMLElement>('[aria-current]')
      if (strip && on) strip.scrollLeft += on.getBoundingClientRect().left - strip.getBoundingClientRect().left - 18
    }
    bring()
    // The words get wider once the font has loaded.
    document.fonts.ready.then(bring)
  }, [path, show])
  const isOn = (href: string) => {
    const [base, query] = href.split('?show=')
    if (base === '/admin') return path === base
    if (base !== '/admin/contacts') return path.startsWith(base)
    if (query) return path === base && show === query
    return path.startsWith(base) && !(path === base && (show === 'landlord' || show === 'agent'))
  }
  return (
    <nav ref={nav} className="adm-nav" aria-label="Admin">
      {GROUPS.map((g) => (
        <div key={g.title} className="adm-nav__group">
          {g.title && <p>{g.title}</p>}
          {g.items.map(([href, label]) => (
            <Link key={href} href={href} aria-current={isOn(href) ? 'page' : undefined}>
              {label}
              {counts[href] ? <span>{counts[href]}</span> : null}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}
