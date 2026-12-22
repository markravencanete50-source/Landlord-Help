import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { GuideLinks } from '@/components/GuideLinks'
import { Sources } from '@/components/Sources'
import { REVIEWED_ON } from '@/lib/service-depth'
import { serviceImage } from '@/lib/service-images'
import { RegionDates } from '@/components/RegionDates'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { GUIDES, getGuide } from '@/lib/guides'
import { categoryOf, getService, headlinePrice, servicePath } from '@/lib/services'
import { absoluteUrl } from '@/lib/config'
import { ORG, faqLd, pageMeta } from '@/lib/seo'
import { nextGuides } from '@/lib/topics'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return GUIDES.map((g) => ({ slug: g.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) return {}
  const s = getService(g.photo ?? g.serviceIds[0])
  return pageMeta({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}`, absolute: true, image: s && serviceImage(s.id, s.category).og })
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) notFound()
  const services = g.serviceIds.map((id) => getService(id)).filter((x): x is NonNullable<typeof x> => Boolean(x))
  const main = services[0]
  const pictured = getService(g.photo ?? '') ?? main
  const quoteHref = `/quote?services=${g.serviceIds.join(',')}`
  const path = `/guides/${g.slug}`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    dateModified: REVIEWED_ON.iso,
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: 'en-GB',
    ...(pictured ? { image: absoluteUrl(serviceImage(pictured.id, pictured.category).og) } : {}),
    about: services.map((x) => ({ '@id': absoluteUrl(`${servicePath(x)}#service`) })),
    citation: g.sources.map((x) => x.url),
    author: ORG,
    publisher: ORG,
  }
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: g.title }]}
        title={g.title}
        subtitle={g.summary}
        image={pictured ? serviceImage(pictured.id, pictured.category).src : undefined}
      />
      <section className="sec sec--tight">
        <div className="wrap with-aside">
          <article className="prose">
            <p className="updated">
              Last checked <time dateTime={REVIEWED_ON.iso}>{REVIEWED_ON.text}</time>
            </p>
            {g.slug === 'register-your-rental-property' && <RegionDates />}
            {g.body.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>
              if (b.type === 'ul')
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )
              if (b.type === 'table')
                return (
                  <div key={i} className="gtable">
                    <table>
                      <thead>
                        <tr>
                          {b.head.map((h) => (
                            <th key={h} scope="col">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((c, n) => (n === 0 ? <th key={n} scope="row">{c}</th> : <td key={n}>{c}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              return <p key={i}>{b.text}</p>
            })}
            <Sources sources={g.sources} />
            <GuideLinks guides={nextGuides(g)} title="Read next" id="next-guides" />
          </article>
          <aside className="pricebox" aria-label="Services for this guide">
            <span className="lbl">{services.length > 1 ? 'Services that help' : 'Book this service'}</span>
            <ul className="pricebox__list">
              {services.map((x) => (
                <li key={x.id}>
                  <Link href={servicePath(x)}>{x.short}</Link>
                  <span>{headlinePrice(x)}</span>
                </li>
              ))}
            </ul>
            {main && (
              <p className="pricebox__note">
                See everything in <Link href={`/services/${main.category}`}>{categoryOf(main).title}</Link>.
              </p>
            )}
            <Link href={quoteHref} className="btn">
              Request an estimate
            </Link>
            <p className="pricebox__note">See your total before you order. We confirm the date with you before any work starts.</p>
          </aside>
        </div>
      </section>
      <section className="sec sec--light" aria-labelledby="gfaq">
        <div className="wrap faq-layout">
          <h2 id="gfaq" className="sec-title sec-title--sm">
            Quick answers
          </h2>
          <FaqList faqs={g.faqs} />
        </div>
      </section>
      <CtaBand
        title="Need it done?"
        text="Our team arranges the engineers and assessors. Send a request and we confirm the price and date."
        primary={{ href: quoteHref, label: 'Request an estimate' }}
        secondary={{ href: '/guides', label: 'More guides' }}
      />
      <JsonLd data={article} />
      <JsonLd data={faqLd(g.faqs)} />
    </>
  )
}
