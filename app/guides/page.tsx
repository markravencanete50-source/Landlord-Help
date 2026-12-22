import Link from 'next/link'
import type { CSSProperties } from 'react'
import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { GUIDES, TOPICS } from '@/lib/guides'
import { listLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Landlord Guides: Law, Safety and Costs | Landlord Help',
  description: 'Plain-English guides for landlords and letting agents: the landlord register, the Renters\' Rights Act, deposit disputes, gas safety, EICRs and EPCs.',
  path: '/guides',
  absolute: true,
})

export default function GuidesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides' }]}
        title="Guides for landlords and agents"
        subtitle="The rules that affect your property, in plain English, checked against official sources."
      />
      <section className="sec sec--light" aria-label="Guides">
        <div className="wrap">
          {TOPICS.map((t) => (
            <section key={t} className="gtopic" aria-label={t}>
              <h2>{t}</h2>
              <ul className="guides">
                {GUIDES.filter((g) => g.topic === t).map((g, i) => (
                  <li key={g.slug} data-reveal="" style={{ '--d': i } as CSSProperties}>
                    <Link href={`/guides/${g.slug}`}>
                      <h3>{g.title}</h3>
                      <span>{g.summary}</span>
                      <span className="textlink">Read the guide</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="gtopic__more">
            Need the short version? See the <Link href="/for-landlords">legal checklist</Link> or <Link href="/what-you-need">check what your rental needs</Link>.
          </p>
        </div>
      </section>
      <JsonLd data={listLd('Guides for landlords and agents', GUIDES.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })))} />
    </>
  )
}
