import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { GUIDES, getGuide } from '@/lib/guides'
import { getService, servicePath, headlinePrice } from '@/lib/services'
import { absoluteUrl, SITE_NAME } from '@/lib/config'
import { breadcrumbLd, faqLd, pageMeta } from '@/lib/seo'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return GUIDES.map((g) => ({ slug: g.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) return {}
  return pageMeta({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}`, absolute: true })
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) notFound()
  const service = getService(g.serviceId)
  const path = `/guides/${g.slug}`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    mainEntityOfPage: absoluteUrl(path),
    publisher: { '@type': 'Organization', name: SITE_NAME },
  }
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: g.title }]} />
          <h1 data-reveal="">{g.title}</h1>
          <p className="lead" data-reveal="">{g.summary}</p>
        </div>
      </section>
      <section className="sec sec--tight">
        <div className="wrap two-col">
          <article className="prose">
            <p className="review-note">
              General information for England unless stated, not legal advice. Rules change, so check GOV.UK for the
              current position. (Owner: review before launch.)
            </p>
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
              return <p key={i}>{b.text}</p>
            })}
          </article>
          {service && (
            <aside className="pricebox" style={{ position: 'sticky', top: 90 }} aria-label="Related service">
              <div>
                <span className="lbl">Book this service</span>
                <span className="mid" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.03em' }}>
                  {service.name}
                </span>
              </div>
              <div>
                <span className="lbl">Landlord price</span>
                <span className="big">{headlinePrice(service)}</span>
              </div>
              <div className="btn-row">
                <Link href={`/quote?services=${service.id}`} className="btn">
                  Book this service
                </Link>
                <Link href={servicePath(service)} className="btn btn--ghost">
                  See details
                </Link>
              </div>
            </aside>
          )}
        </div>
      </section>
      <section className="sec sec--paper2" aria-labelledby="gfaq">
        <div className="wrap">
          <h2 id="gfaq" className="head" style={{ marginBottom: 16 }}>
            Quick answers
          </h2>
          <FaqList faqs={g.faqs} compact />
        </div>
      </section>
      <CtaBand
        title="Need it done?"
        text="Our team arranges the engineers and assessors. Send a request and we confirm the price and date."
        primary={{ href: `/quote?services=${g.serviceId}`, label: 'Get a quote' }}
        secondary={{ href: '/guides', label: 'More guides' }}
      />
      <JsonLd data={article} />
      <JsonLd data={faqLd(g.faqs)} />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: g.title, path },
        ])}
      />
    </>
  )
}
