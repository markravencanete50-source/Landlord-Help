'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { CATEGORIES } from '@/lib/services'
import { SITE_NAME } from '@/lib/config'

type NavItem = { href: string; label: string }

// Desktop: hover or keyboard focus reveals the menu, and the label itself links to the section's landing page.
// Mobile (inside the open burger menu): every dropdown renders inline as an always-expanded grouped list.
function NavDropdown({ label, href, items, active }: { label: string; href: string; items: NavItem[]; active: boolean }) {
  return (
    <div className="lh-nav__dd">
      <Link href={href} className="lh-nav__dd-trigger" aria-haspopup="true" aria-current={active ? 'page' : undefined}>
        {label}
        <span className="lh-nav__dd-caret" aria-hidden="true">&#9662;</span>
      </Link>
      <div className="lh-nav__dd-menu">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="lh-nav__dd-item">
            {it.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

const SERVICE_ITEMS: NavItem[] = [
  { href: '/services', label: 'All services and prices' },
  ...CATEGORIES.map((c) => ({ href: `/services/${c.id}`, label: c.short })),
]

const AGENT_ITEMS: NavItem[] = [
  { href: '/for-agents', label: 'How outsourcing works' },
  { href: '/trade-account', label: 'Open a trade account' },
]

const GUIDE_ITEMS: NavItem[] = [
  { href: '/for-landlords', label: 'Checklist before you let' },
  { href: '/guides', label: 'All guides' },
]

const ABOUT_ITEMS: NavItem[] = [
  { href: '/about', label: 'About Landlord Help' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [openFor, setOpenFor] = useState<string | null>(null)
  // The drawer closes itself when the route changes.
  const open = openFor === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const is = (p: string) => pathname === p || pathname.startsWith(`${p}/`)

  return (
    <nav className={`lh-nav${scrolled ? ' is-scrolled' : ''}`} aria-label="Main">
      <div className="lh-nav__inner">
        <Link href="/" className="lh-nav__logo" aria-label={`${SITE_NAME}, home`}>
          <span className="lh-nav__logo-top">
            Landlord <em>Help</em>
          </span>
          <span className="lh-nav__logo-sub">Landlord services</span>
        </Link>

        <button
          type="button"
          className="lh-nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="lh-nav-links"
          onClick={() => setOpenFor(open ? null : pathname)}
        >
          <span className={`lh-nav__burger-bar${open ? ' is-open' : ''}`} />
          <span className={`lh-nav__burger-bar${open ? ' is-open' : ''}`} />
          <span className={`lh-nav__burger-bar${open ? ' is-open' : ''}`} />
        </button>

        <div id="lh-nav-links" className={`lh-nav__links${open ? ' lh-nav__links--open' : ''}`}>
          <NavDropdown label="Services and prices" href="/services" items={SERVICE_ITEMS} active={is('/services')} />
          <NavDropdown label="For agents" href="/for-agents" items={AGENT_ITEMS} active={is('/for-agents') || is('/trade-account')} />
          <NavDropdown label="Guides" href="/guides" items={GUIDE_ITEMS} active={is('/guides') || is('/for-landlords')} />
          <NavDropdown label="About" href="/about" items={ABOUT_ITEMS} active={is('/about') || is('/contact')} />
          <Link href="/quote" className="nav-btn-primary">
            Get a quote
          </Link>
        </div>
      </div>
    </nav>
  )
}
