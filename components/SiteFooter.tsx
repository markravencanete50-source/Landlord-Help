import Link from 'next/link'
import { CATEGORIES } from '@/lib/services'
import { CONTACT_PHONE, DELIVERED_BY, SITE_NAME } from '@/lib/config'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <h2>{SITE_NAME}</h2>
            <p className="footer-about">
              Landlord services sold one at a time, at fixed prices, for letting agents and private landlords in the UK.
            </p>
            {CONTACT_PHONE && (
              <p>
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>
              </p>
            )}
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href={`/services/${c.id}`}>{c.short}</Link>
                </li>
              ))}
              <li>
                <Link href="/pricing">All prices</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Who it is for</h2>
            <ul>
              <li>
                <Link href="/for-agents">Letting agents</Link>
              </li>
              <li>
                <Link href="/trade-account">Trade account</Link>
              </li>
              <li>
                <Link href="/for-landlords">Landlords</Link>
              </li>
              <li>
                <Link href="/guides">Guides</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/quote">Get a quote</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-big" aria-hidden="true">
          Landlord Help
        </div>
        <div className="footer-legal">
          <span>{DELIVERED_BY}.</span>
          <span>&copy; {new Date().getFullYear()} {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  )
}
