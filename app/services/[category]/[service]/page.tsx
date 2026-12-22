import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { GuideLinks } from '@/components/GuideLinks'
import { serviceImage } from '@/lib/service-images'
import { JsonLd } from '@/components/JsonLd'
import { ServicePriceTable } from '@/components/ServicePriceTable'
import { ServiceRow } from '@/components/ServiceRow'
import { Sources } from '@/components/Sources'
import { SERVICES, getCategory, getService, headlinePrice, serviceTitle, servicePath, startsAt } from '@/lib/services'
import { absoluteUrl } from '@/lib/config'
import { ORG, faqLd, pageMeta } from '@/lib/seo'
import { costAnswer, guidesFor, legalQuestion, questionsFor } from '@/lib/topics'
import { formatGBP } from '@/lib/pricing'
import { depthFor } from '@/lib/service-depth'
import type { Point } from '@/lib/service-depth'

const TOC = [
  ['what', 'What it is'],
  ['why', 'Why it matters'],
  ['process', 'How it works'],
  ['prepare', 'How to prepare'],
  ['result', 'What happens next'],
  ['cost', 'What it costs'],
  ['who', 'Landlords and agents'],
  ['questions', 'Questions'],
]

function Points({ items }: { items: Point[] }) {
  return (
    <dl className="points">
      {items.map((p) => (
        <div key={p.t}>
          <dt>{p.t}</dt>
          <dd>{p.d}</dd>
        </div>
      ))}
    </dl>
  )
}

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
      ? 'Price on request.'
      : `${startsAt(s) ? 'From ' : ''}${formatGBP(s.price)}${s.unit ? ` ${s.unit}` : ''}.`
  return pageMeta({
    title: serviceTitle(s),
    description: `${s.tagline} ${priceSentence} See what is included, how it works and how to prepare.`,
    path: servicePath(s),
    image: serviceImage(s.id, s.category).og,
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
  const d = depthFor(s.id)
  if (!d) notFound()
  const asked = [...s.faqs, ...d.faqs]
  const faqs = [...legalQuestion(s, asked), ...asked]
  const ask = questionsFor(s)
  const bookLabel = s.price === null ? 'Request an estimate' : 'Book this service'
  const related = s.related.map((id) => getService(id)).filter((r): r is NonNullable<typeof r> => Boolean(r))

  const serviceLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`${path}#service`),
    name: s.name,
    description: s.whatItIs,
    url: absoluteUrl(path),
    image: absoluteUrl(serviceImage(s.id, cat.id).og),
    serviceType: s.titleName,
    category: cat.title,
    audience: [
      { '@type': 'Audience', audienceType: 'Private landlords' },
      { '@type': 'Audience', audienceType: 'Letting and estate agents' },
    ],
    provider: ORG,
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
        image={serviceImage(s.id, cat.id).src}
        imageAlt={serviceImage(s.id, cat.id).alt}
        aside={
          <aside className="pricebox pricebox--inline" aria-label="Price">
            <div>
              <span className="lbl">Price</span>
              <span className="big">
                {headlinePrice(s)}
              </span>
            </div>
            <Link href={quoteHref} className="btn btn--sun">
              {bookLabel}
            </Link>
            <p className="pricebox__note">See your total before you order. We confirm the date with you before any work starts.</p>
          </aside>
        }
      />

      <section className="facts-band" aria-label="At a glance">
        <dl className="wrap">
          {d.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap doc">
        <aside className="doc__side">
          <nav aria-label="On this page">
            <p>On this page</p>
            <ul>
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={quoteHref} className="btn">
            {bookLabel}
          </Link>
        </aside>

        <div className="doc__main">
          <section id="what" aria-labelledby="what-t">
            <h2 id="what-t">{ask.what}</h2>
            <p>{s.whatItIs}</p>
            <h3>What&rsquo;s included</h3>
            <ul className="checks">
              {s.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>

          <section id="why" aria-labelledby="why-t">
            <h2 id="why-t">Why it matters</h2>
            {d.why.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Points items={d.why.points} />
          </section>

          <section id="process" aria-labelledby="process-t">
            <h2 id="process-t">How it works, step by step</h2>
            <ol className="stepper">
              {d.process.map((p) => (
                <li key={p.t}>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="prepare" aria-labelledby="prepare-t">
            <h2 id="prepare-t">How to prepare</h2>
            <ul className="bullets">
              {d.prepare.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <section id="result" aria-labelledby="result-t">
            <h2 id="result-t">{d.result.title}</h2>
            <p>{d.result.intro}</p>
            <Points items={d.result.points} />
          </section>

          <section id="cost" aria-labelledby="cost-t">
            <h2 id="cost-t">{ask.cost}</h2>
            <p>{costAnswer(s)}</p>
            <ServicePriceTable lines={s.pricing} />
            {s.price !== null && <p className="svc__note">Prices include VAT where it applies.</p>}
            <h3>Good to know</h3>
            <ul className="bullets">
              {s.goodToKnow.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </section>

          <section id="who" aria-labelledby="who-t">
            <h2 id="who-t">For landlords and letting agents</h2>
            <h3>If you are a landlord</h3>
            <p>{s.forLandlords}</p>
            <h3>If you are a letting or estate agent</h3>
            <p>
              {s.forAgents} You can send up to 10 properties in one request, or{' '}
              <Link href="/trade-account">open a trade account</Link> for one monthly invoice.
            </p>
          </section>

          <section id="questions" aria-labelledby="questions-t">
            <h2 id="questions-t">Common questions</h2>
            <FaqList faqs={faqs} />
          </section>

          <GuideLinks guides={guidesFor(s.id).slice(0, 3)} title="Read the rules in full" id="guides-t" />

          <Sources sources={d.sources} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="sec sec--light sec--tight" aria-labelledby="rel-title">
          <div className="wrap">
            <h2 id="rel-title" className="sec-title sec-title--sm">
              Goes well with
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
            {headlinePrice(s)}
          </strong>
        </p>
        <Link href={quoteHref} className="btn">
          {s.price === null ? 'Request an estimate' : 'Book'}
        </Link>
      </div>

      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd(faqs)} />
    </>
  )
}
