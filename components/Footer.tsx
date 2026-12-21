import Link from 'next/link'
import { CATEGORIES } from '@/lib/services'
import { CONTACT_PHONE, DELIVERED_BY, SITE_NAME } from '@/lib/config'

type FooterLink = { href: string; label: string }

const AGENT_LINKS: FooterLink[] = [
  { href: '/for-agents', label: 'Outsource to us' },
  { href: '/trade-account', label: 'Open a trade account' },
  { href: '/for-agents#rate-card', label: 'Trade rate card' },
  { href: '/quote?audience=agent', label: 'Get a trade quote' },
]

const LANDLORD_LINKS: FooterLink[] = [
  { href: '/for-landlords', label: 'Before you let' },
  { href: '/pricing', label: 'Prices' },
  { href: '/guides', label: 'Landlord guides' },
  { href: '/quote?audience=landlord', label: 'Get a quote' },
]

const COMPANY_LINKS: FooterLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
]

const SERVICE_LINKS: FooterLink[] = [
  { href: '/services', label: 'All services' },
  ...CATEGORIES.map((c) => ({ href: `/services/${c.id}`, label: c.short })),
]

function Column({ head, links }: { head: string; links: FooterLink[] }) {
  return (
    <div className="lh-ft__col">
      <div className="lh-ft__col-head">{head}</div>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="lh-ft__link">
          {l.label}
        </Link>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="lh-ft">
      <div className="lh-ft__glow" aria-hidden="true" />
      <div className="lh-ft__inner">
        <div className="lh-ft__brand">
          <div className="lh-ft__word">
            <span>
              Landlord <em>Help</em>
            </span>
            <span className="lh-ft__word-sub">Landlord services</span>
          </div>
          <p className="lh-ft__tag">
            Landlord services sold one at a time, at fixed prices, for letting agents and private landlords in the UK.
          </p>
          <div className="lh-ft__by">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo_HOL_tight.png" alt="House of Lettings" width={46} height={46} />
            <span>{DELIVERED_BY}</span>
          </div>
          {CONTACT_PHONE && (
            <p>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>
            </p>
          )}
          <Link href="/quote" className="lh-ft__updates">
            Get a quote
          </Link>
        </div>

        <nav className="lh-ft__cols" aria-label="Footer">
          <Column head="Services" links={SERVICE_LINKS} />
          <Column head="For Agents" links={AGENT_LINKS} />
          <Column head="For Landlords" links={LANDLORD_LINKS} />
          <Column head="Company" links={COMPANY_LINKS} />
        </nav>
      </div>

      <div className="lh-ft__bar">
        <span>
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </span>
        <div className="lh-ft__bar-links">
          <Link href="/privacy" className="lh-ft__bar-link">
            Privacy Policy
          </Link>
          <span className="lh-ft__dotsep" aria-hidden="true">
            &middot;
          </span>
          <Link href="/terms" className="lh-ft__bar-link">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  )
}
