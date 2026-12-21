'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { CONTACT_PHONE, SITE_NAME } from '@/lib/config'

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/for-agents', label: 'For agents' },
  { href: '/for-landlords', label: 'For landlords' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/guides', label: 'Guides' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [openFor, setOpenFor] = useState<string | null>(null)
  // The menu closes itself when the route changes.
  const open = openFor === pathname
  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <Link href="/" className="wordmark" aria-label={`${SITE_NAME}, home`}>
          {SITE_NAME}
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/quote" className="btn header-cta">
          Get a quote
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenFor(open ? null : pathname)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          {CONTACT_PHONE && <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>}
          <Link href="/quote" className="btn">
            Get a quote
          </Link>
        </nav>
      )}
    </header>
  )
}
