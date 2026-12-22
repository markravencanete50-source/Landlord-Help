import Link from 'next/link'
import { AudienceSwitch } from '@/components/AudienceSwitch'
import { QuoteBox } from '@/components/QuoteBox'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { Aud, AudBlock } from '@/components/Aud'
import { AGENT_FAQS, LANDLORD_FAQS, allFaqs } from '@/lib/faqs'
import { CATEGORIES, SERVICES, getService, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import { GUIDES } from '@/lib/guides'
import { formatGBP } from '@/lib/pricing'
import { pageMeta, faqLd } from '@/lib/seo'
import { DELIVERED_BY } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Landlord Services at Fixed Prices | Gas Safety, EICR, EPC, Inventories | Landlord Help',
  description:
    'Every landlord service priced up front: gas safety certificates, EICRs, EPCs, inventories, referencing and more. For landlords and letting agents. Request a quote in minutes.',
  path: '/',
  absolute: true,
})

const POPULAR = ['gas-safety', 'eicr', 'epc', 'inventory-handover', 'check-out', 'referencing-service']

const CATEGORY_IMAGE: Record<string, string> = {
  inventory: '/images/cat-inventory-window-check.webp',
  marketing: '/images/cat-marketing-living-room.webp',
  referencing: '/images/cat-referencing-handshake.webp',
  compliance: '/images/cat-compliance-electrician.webp',
  legal: '/images/cat-legal-signing.webp',
  insurance: '/images/insurance-rain-roof.webp',
}

const LANDLORD_STEPS = [
  { t: 'Pick what you need', d: 'Choose one service or several, then add the property and a preferred date.' },
  { t: 'We confirm price and date', d: 'Our team replies with the exact price and a booking date. No payment is taken online.' },
  { t: 'The job is done', d: 'Certificates and reports are issued digitally, ready to store and share with tenants.' },
]

const AGENT_STEPS = [
  { t: 'Open a trade account', d: 'Tell us about your agency and we get in touch to set the account up.' },
  { t: 'Send the jobs', d: 'Book one job, or up to 10 properties and several services in a single request.' },
  { t: 'One invoice a month', d: 'Reports and certificates come back digitally, with monthly invoicing instead of paying job by job.' },
]

function Steps({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <ol className="how">
      {steps.map((s) => (
        <li key={s.t}>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  )
}

export default function Home() {
  const popular = POPULAR.map((id) => getService(id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  return (
    <>
      <section className="home-hero on-dark" aria-labelledby="hero-title">
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="home-hero__shade" aria-hidden="true" />
        <div className="home-hero__in">
          <h1 id="hero-title">
            Every landlord service, <span>at a price you can see</span>
          </h1>
          <p className="home-hero__sub">
            <Aud
              landlord="Gas safety, EICRs, EPCs, inventories, referencing and more. Book one job at a time, with no management fee."
              agent="Outsource inventories, safety certificates and referencing at fixed prices, with one invoice a month."
            />
          </p>
          <AudienceSwitch />
          <QuoteBox />
          <p className="home-hero__alt">
            <Link href="/services">
              See all services and prices
            </Link>
          </p>
        </div>
      </section>

      <section className="facts on-dark" aria-label="Why use Landlord Help">
        <ul className="wrap">
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo_HOL_tight.png" alt="" width={36} height={36} />
            {DELIVERED_BY}
          </li>
          <li>Gas Safe registered engineers</li>
          <li>Price confirmed before you commit</li>
          <li>Digital certificates and reports</li>
        </ul>
      </section>

      <section className="sec" aria-labelledby="price-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="price-title" className="sec-title">
              <Aud landlord="The jobs landlords need most" agent="The jobs agents outsource most" />
            </h2>
            <p className="sec-sub">
              Prices marked “from” depend on the size of the property.
            </p>
          </div>
          <ul className="pop">
            {popular.map((s) => (
              <li key={s.id}>
                <Link href={servicePath(s)}>
                  <span className="pop__name">{s.short}</span>
                  <span className="pop__price">
                    {headlinePrice(s)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="btn btn--outline">
            See all {SERVICES.length} services
          </Link>
        </div>
      </section>

      <section className="sec sec--light" aria-labelledby="cats-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="cats-title" className="sec-title">
              What we can take off your hands
            </h2>
          </div>
          <ul className="cats">
            {CATEGORIES.map((c) => {
              const prices = servicesIn(c.id)
                .map((s) => s.price)
                .filter((p): p is number => p !== null)
              const low = prices.length ? Math.min(...prices) : null
              return (
                <li key={c.id}>
                  <Link href={`/services/${c.id}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={CATEGORY_IMAGE[c.id]} alt="" loading="lazy" decoding="async" width={600} height={400} />
                    <span className="cats__text">
                      <span className="cats__name">{c.short}</span>
                      {low !== null && (
                        <span className="cats__from">
                          From {formatGBP(low)}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="how-title" className="sec-title">
              How it works
            </h2>
          </div>
          <AudBlock only="landlord">
            <Steps steps={LANDLORD_STEPS} />
            <div className="btn-row">
              <Link href="/for-landlords" className="btn btn--outline">
                Checklist before you let
              </Link>
            </div>
          </AudBlock>
          <AudBlock only="agent">
            <Steps steps={AGENT_STEPS} />
            <div className="btn-row">
              <Link href="/trade-account" className="btn">
                Open a trade account
              </Link>
              <Link href="/for-agents" className="btn btn--outline">
                How outsourcing works
              </Link>
            </div>
          </AudBlock>
        </div>
      </section>

      <section className="sec sec--navy on-dark" aria-labelledby="changes-title">
        <div className="wrap changes">
          <div>
            <h2 id="changes-title" className="sec-title">
              The rules changed in 2026. Are you ready?
            </h2>
            <p className="sec-sub">
              Landlords in England now have to register each property, give tenants new written information, and prove a legal
              reason to end a tenancy. The certificates and reports we arrange are the evidence you will be asked for.
            </p>
          </div>
          <ul>
            {GUIDES.slice(0, 3).map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`}>
                  <strong>{g.title}</strong>
                  <span>{g.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS: add real customer reviews here once they exist, with permission and a real source. */}

      <section className="sec sec--light" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <h2 id="faq-title" className="sec-title">
            Common questions
          </h2>
          <div>
            <AudBlock only="landlord">
              <FaqList faqs={LANDLORD_FAQS} />
            </AudBlock>
            <AudBlock only="agent">
              <FaqList faqs={AGENT_FAQS} />
            </AudBlock>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us what the property needs."
        text="Three short steps. We reply with the exact price and a date, and nothing is charged online."
        primary={{ href: '/quote', label: 'Get a quote' }}
      />

      <JsonLd data={faqLd(allFaqs())} />
    </>
  )
}
