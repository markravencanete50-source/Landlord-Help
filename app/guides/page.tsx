import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { GUIDES } from '@/lib/guides'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Landlord Guides | Register, Renters\' Rights Act and Safety Rules | Landlord Help',
  description: 'Plain-English guides for landlords and letting agents: the landlord register, the Renters\' Rights Act, deposit disputes, gas safety, EICRs and EPCs.',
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
        subtitle="The rules that affect your property, in plain English, checked against official sources."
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
