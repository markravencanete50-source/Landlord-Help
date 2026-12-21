import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { GUIDES } from '@/lib/guides'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Landlord Guides | Gas Safety, EICR and EPC Rules | Landlord Help',
  description: 'Plain-English guides to the safety certificates landlords need: gas safety, EICR every 5 years, and the EPC minimum rating.',
  path: '/guides',
  absolute: true,
})

export default function GuidesPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Guides' }]} />
          <h1 data-reveal="">Guides for landlords and agents</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            Short, careful explanations of the rules behind the certificates. General information, not legal advice.
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Guides">
        <div className="wrap">
          <ul className="guides">
            {GUIDES.map((g, i) => (
              <li key={g.slug} data-reveal="" style={{ '--d': i } as CSSProperties}>
                <Link href={`/guides/${g.slug}`}>
                  <h2>{g.title}</h2>
                  <span>{g.summary}</span>
                  <span className="textlink">Read the guide</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }])} />
    </>
  )
}
