import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { ServicePriceTable } from '@/components/ServicePriceTable'
import { ServicePrice } from '@/components/ServicePrice'
import { ServiceRow } from '@/components/ServiceRow'
import { Aud } from '@/components/Aud'
import { AudienceSwitch } from '@/components/AudienceSwitch'
import { SERVICES, getCategory, getService, serviceTitle, servicePath, startsAt } from '@/lib/services'
import { absoluteUrl, SITE_NAME } from '@/lib/config'
import { breadcrumbLd, faqLd, pageMeta } from '@/lib/seo'
import { discountPercent, formatGBP } from '@/lib/pricing'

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
      : `${startsAt(s) ? 'From ' : ''}${formatGBP(s.price)}${s.unit ? ` ${s.unit}` : ''}, with trade pricing for letting agents.`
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
  const bookLabel = s.price === null ? 'Get a quote' : 'Book this service'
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
      ...(startsAt(s)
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
        title={s.name}
        subtitle={s.tagline}
        aside={
          <aside className="pricebox" aria-label="Price">
            <div>
              <span className="lbl">{s.price === null ? 'Price' : <Aud landlord="Landlord price" agent="Trade price" />}</span>
              <span className="big">
                <ServicePrice service={s} />
              </span>
            </div>
            <Link href={quoteHref} className="btn">
              {bookLabel}
            </Link>
            <p className="pricebox__note">Nothing is charged online. We confirm the price and date first.</p>
            {s.price !== null && <AudienceSwitch />}
          </aside>
        }
      />

      <section className="sec sec--tight" aria-labelledby="what-title">
        <div className="wrap svc">
          <div className="svc__main">
            <h2 id="what-title">What it is</h2>
            <p>{s.whatItIs}</p>
            <p>
              <Aud landlord={s.forLandlords} agent={s.forAgents} />
            </p>
            <h2>What&rsquo;s included</h2>
            <ul className="checks">
              {s.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div className="svc__side">
            <h2>Price breakdown</h2>
            <ServicePriceTable lines={s.pricing} />
            {s.price !== null && (
              <p className="svc__note">
                <Aud
                  landlord="Prices include VAT where it applies."
                  agent={`Trade prices are ${discountPercent}% below the landlord price and need a trade account. Prices include VAT where it applies.`}
                />
              </p>
            )}
            <h2>Good to know</h2>
            <ul className="bullets">
              {s.goodToKnow.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec sec--light sec--tight" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <h2 id="faq-title" className="sec-title sec-title--sm">
            Common questions
          </h2>
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec sec--tight" aria-labelledby="rel-title">
          <div className="wrap">
            <h2 id="rel-title" className="sec-title sec-title--sm">
              Often booked with
            </h2>
            <ul className="plist">
              {related.map((r) => (
                <ServiceRow key={r.id} service={r} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="bookbar">
        <p>
          <span>{s.short}</span>
          <strong>
            <ServicePrice service={s} />
          </strong>
        </p>
        <Link href={quoteHref} className="btn">
          {s.price === null ? 'Get a quote' : 'Book'}
        </Link>
      </div>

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
