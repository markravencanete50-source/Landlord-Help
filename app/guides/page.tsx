import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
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
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides' }]}
        eyebrow="Landlord guides"
        title="Guides for landlords and agents"
        subtitle="Short, careful explanations of the rules behind the certificates. General information, not legal advice."
      />
      <section className="sec sec--light" aria-label="Guides">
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
