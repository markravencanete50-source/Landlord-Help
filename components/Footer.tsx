import Link from 'next/link'
import { CATEGORIES } from '@/lib/services'
import { CONTACT_EMAIL, CONTACT_PHONE, DELIVERED_BY, SITE_NAME } from '@/lib/config'

type FooterLink = { href: string; label: string }

const HELP_LINKS: FooterLink[] = [
  { href: '/for-landlords', label: 'Checklist before you let' },
  { href: '/guides', label: 'Landlord guides' },
  { href: '/for-agents', label: 'For letting agents' },
  { href: '/trade-account', label: 'Open a trade account' },
]

const COMPANY_LINKS: FooterLink[] = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/quote', label: 'Get a quote' },
]

const SERVICE_LINKS: FooterLink[] = [
  { href: '/services', label: 'All services and prices' },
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
          {CONTACT_EMAIL && (
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          )}
          {CONTACT_PHONE && (
            <p>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>
            </p>
          )}
        </div>

        <nav className="lh-ft__cols" aria-label="Footer">
          <Column head="Services" links={SERVICE_LINKS} />
          <Column head="Landlords and agents" links={HELP_LINKS} />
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
