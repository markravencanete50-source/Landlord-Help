import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, SERVICES, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import { absoluteUrl } from '@/lib/config'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: `All Landlord Services | ${SERVICES.length} Services at Fixed Prices | Landlord Help`,
  description:
    'Gas safety, EICR, EPC, inventories, referencing, marketing, legal and insurance. Every service priced individually, with trade pricing for letting agents.',
  path: '/services',
  absolute: true,
})

export default function ServicesPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: absoluteUrl(servicePath(s)),
    })),
  }
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
          <h1 data-reveal="">Every service, one at a time</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            {SERVICES.length} services in {CATEGORIES.length} groups. Each has its own fixed price and no management fee.
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Services by group">
        <div className="wrap">
          <ul className="cats">
            {CATEGORIES.map((c) => (
              <li key={c.id} data-reveal="">
                <div>
                  <h2 className="head" style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.6vw, 2.75rem)' }}>
                    <Link href={`/services/${c.id}`}>{c.title}</Link>
                  </h2>
                  <p className="blurb">{c.blurb}</p>
                </div>
                <ul>
                  {servicesIn(c.id).map((s) => (
                    <li key={s.id}>
                      <Link href={servicePath(s)}>
                        <span className="nm">{s.name}</span>
                        <span className="pr">{headlinePrice(s)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        title="Not sure what you need?"
        text="Read the guides on gas safety, electrical safety and EPCs, or send us the property details."
        primary={{ href: '/quote', label: 'Get a quote' }}
        secondary={{ href: '/guides', label: 'Read the guides' }}
      />
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
    </>
  )
}
