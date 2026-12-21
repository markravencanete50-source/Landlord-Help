import Link from 'next/link'
import { pageMeta } from '@/lib/seo'

export const metadata = { ...pageMeta({ title: 'Page not found | Landlord Help', description: 'That page could not be found.', path: '/404', absolute: true }), robots: { index: false, follow: false } }

export default function NotFound() {
  return (
    <section className="sec nf">
      <div className="wrap">
        <p className="num" aria-hidden="true">404</p>
        <h1 className="head" style={{ marginTop: 16 }}>That page is not here.</h1>
        <p className="lead" style={{ marginTop: 16 }}>It may have moved. Try the services list or the price table.</p>
        <div className="btn-row" style={{ marginTop: 28 }}>
          <Link href="/services" className="btn">See services</Link>
          <Link href="/pricing" className="btn btn--ghost">See prices</Link>
        </div>
      </div>
    </section>
  )
}
