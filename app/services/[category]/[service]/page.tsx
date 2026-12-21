import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { ServicePriceTable } from '@/components/ServicePriceTable'
import { CtaBand } from '@/components/ServiceCta'
import { SERVICES, getCategory, getService, headlinePrice, serviceTitle, servicePath } from '@/lib/services'
import { absoluteUrl, SITE_NAME } from '@/lib/config'
import { breadcrumbLd, faqLd, pageMeta } from '@/lib/seo'
import { formatGBP, tradePrice } from '@/lib/pricing'

type Params = { category: string; service: string }

export function generateStaticParams(): Params[] {
  return SERVICES.map((s) => ({ category: s.category, service: s.id }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, service } = await params
  const s = getService(service)
  if (!s || s.category !== category) return {}
  const priceSentence =
    s.price === null
      ? 'Quote on request.'
      : `${s.from ? 'From ' : ''}${formatGBP(s.price)}${s.unit ? ` ${s.unit}` : ''}, with trade pricing for letting agents.`
  return pageMeta({
    title: serviceTitle(s),
    description: `${s.tagline} ${priceSentence} Request a booking online.`,
    path: servicePath(s),
    absolute: true,
  })
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { category, service } = await params
  const s = getService(service)
  const cat = getCategory(category)
  if (!s || !cat || s.category !== cat.id) notFound()

  const path = servicePath(s)
  const quoteHref = `/quote?services=${s.id}`
  const related = s.related.map((id) => getService(id)).filter((r): r is NonNullable<typeof r> => Boolean(r))

  const serviceLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.whatItIs,
    url: absoluteUrl(path),
    serviceType: cat.title,
    provider: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/') },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
  }
  if (s.price !== null) {
    serviceLd.offers = {
      '@type': 'Offer',
      priceCurrency: 'GBP',
      url: absoluteUrl(path),
      ...(s.from
        ? { priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'GBP', minPrice: s.price } }
        : { price: s.price }),
    }
  }

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: cat.short, href: `/services/${cat.id}` },
          { name: s.short },
        ]}
        eyebrow={cat.title}
        title={s.name}
        subtitle={s.tagline}
        aside={
          <aside className="pricebox" aria-label="Price">
            <div>
              <span className="lbl">{s.price === null ? 'Price' : 'Landlord price'}</span>
              <span className="big">{s.price === null ? 'Quote' : headlinePrice(s)}</span>
            </div>
            {s.price !== null && (
              <div className="trade">
                <span className="lbl">Trade price for letting agents</span>
                <span className="mid">
                  {s.from ? 'from ' : ''}
                  {formatGBP(tradePrice(s.price))}
                  {s.unit ? ` ${s.unit}` : ''}
                </span>
              </div>
            )}
            <div className="btn-row">
              <Link href={quoteHref} className="btn">
                {s.price === null ? 'Get a quote' : 'Book this service'}
              </Link>
              {s.price !== null && (
                <Link href={`/quote?services=${s.id}&audience=agent`} className="btn btn--ghost">
                  Get a trade quote
                </Link>
              )}
            </div>
          </aside>
        }
      />

      <section className="svc-detail" aria-labelledby="what-title">
        <div className="svc-detail__in">
          <div className="svc-card" data-reveal="">
            <div className="as-detail-grid">
              <div>
                <h2 id="what-title" className="as-label">
                  What it is
                </h2>
                <p className="as-text">{s.whatItIs}</p>
                <div className="svc-audience">
                  <div className="info-card info-card--agent">
                    <h3>For letting agents</h3>
                    <p>{s.forAgents}</p>
                  </div>
                  <div className="info-card info-card--landlord">
                    <h3>For landlords</h3>
                    <p>{s.forLandlords}</p>
                  </div>
                </div>
                <h2 className="as-label as-label--next">What&rsquo;s included</h2>
                <ul className="as-incl">
                  {s.included.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <ServicePriceTable lines={s.pricing} />
                <div className="as-know">
                  <h2 className="as-know__label">Good to know</h2>
                  <ul>
                    {s.goodToKnow.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="as-order">
              <Link href={quoteHref} className="btn">
                {s.price === null ? 'Get a quote' : 'Book this service'}
              </Link>
              <Link href="/pricing" className="textlink">
                See all prices
              </Link>
            </div>
          </div>

          <div className="svc-block" aria-labelledby="faq-title">
            <h2 id="faq-title">Common questions</h2>
            <FaqList faqs={s.faqs} />
          </div>

          {related.length > 0 && (
            <div className="svc-block" aria-labelledby="rel-title">
              <h2 id="rel-title">Often booked with</h2>
              <ul className="related">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={servicePath(r)}>
                      <span>{r.name}</span>
                      <span>{headlinePrice(r)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title={s.price === null ? 'Tell us what you need.' : 'Ready to book?'}
        text="Send a request and our team will confirm the price and the date. Nothing is charged online."
        primary={{ href: quoteHref, label: s.price === null ? 'Get a quote' : 'Book this service' }}
        secondary={{ href: '/trade-account', label: 'Open a trade account' }}
      />

      <JsonLd data={serviceLd} />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: cat.short, path: `/services/${cat.id}` },
          { name: s.short, path },
        ])}
      />
      <JsonLd data={faqLd(s.faqs)} />
    </>
  )
}
