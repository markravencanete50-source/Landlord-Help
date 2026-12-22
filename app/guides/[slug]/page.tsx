import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { Aud } from '@/components/Aud'
import { ServicePrice } from '@/components/ServicePrice'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { GUIDES, getGuide } from '@/lib/guides'
import { getService, servicePath } from '@/lib/services'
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
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/guides' }, { name: g.title }]}
        eyebrow="Landlord guide"
        title={g.title}
        subtitle={g.summary}
      />
      <section className="sec sec--tight">
        <div className="wrap with-aside">
          <article className="prose">
            <p className="review-note">
              General information for England unless stated, not legal advice. Rules change, so check GOV.UK for the
              current position.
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
            <aside className="pricebox" aria-label="Related service">
              <div>
                <span className="lbl">Book this service</span>
                <span className="mid">
                  {service.name}
                </span>
              </div>
              <div>
                <span className="lbl">
                  <Aud landlord="Landlord price" agent="Trade price" />
                </span>
                <span className="big">
                  <ServicePrice service={service} />
                </span>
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
