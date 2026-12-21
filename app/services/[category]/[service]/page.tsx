import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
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
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Services', href: '/services' },
              { name: cat.short, href: `/services/${cat.id}` },
              { name: s.short },
            ]}
          />
          <div className="split">
            <div>
              <h1 data-reveal="">{s.name}</h1>
              <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
                {s.tagline}
              </p>
            </div>
            <aside className="pricebox" data-reveal="" style={{ '--d': 2 } as CSSProperties} aria-label="Price">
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
                    Get a quote
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sec sec--tight" aria-labelledby="what-title">
        <div className="wrap">
          <h2 id="what-title" className="head" data-reveal="" style={{ maxWidth: '14ch' }}>
            What it is
          </h2>
          <p className="lead measure" data-reveal="" style={{ marginTop: 24, maxWidth: '60ch' }}>
            {s.whatItIs}
          </p>
          <div className="audience-cols">
            <div data-reveal="">
              <h3>For letting agents</h3>
              <p>{s.forAgents}</p>
            </div>
            <div data-reveal="" style={{ '--d': 1 } as CSSProperties}>
              <h3>For landlords</h3>
              <p>{s.forLandlords}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--green on-dark" aria-labelledby="inc-title">
        <div className="wrap two-col">
          <h2 id="inc-title" className="head" data-reveal="" style={{ maxWidth: '12ch' }}>
            What is included
          </h2>
          <ul className="checks" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            {s.included.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="price-title">
        <div className="wrap">
          <h2 id="price-title" className="head" data-reveal="" style={{ marginBottom: 32 }}>
            Pricing
          </h2>
          <div data-reveal="">
            <ServicePriceTable lines={s.pricing} />
          </div>
          <p className="small soft" style={{ marginTop: 16 }}>
            Prices include VAT where it applies.
          </p>
        </div>
      </section>

      <section className="sec sec--paper2" aria-labelledby="good-title">
        <div className="wrap two-col">
          <h2 id="good-title" className="head" data-reveal="" style={{ maxWidth: '12ch' }}>
            Good to know
          </h2>
          <ul className="checks" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            {s.goodToKnow.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="faq-title">
        <div className="wrap">
          <h2 id="faq-title" className="head" data-reveal="" style={{ marginBottom: 16 }}>
            Common questions
          </h2>
          <FaqList faqs={s.faqs} compact />
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec sec--tight" aria-labelledby="rel-title">
          <div className="wrap">
            <h2 id="rel-title" className="head" data-reveal="" style={{ marginBottom: 28 }}>
              Often booked with
            </h2>
            <ul className="related" data-reveal="">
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
        </section>
      )}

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
