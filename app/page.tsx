import Link from 'next/link'
import { HeroFilm } from '@/components/HeroFilm'
import { PropertyCheck } from '@/components/PropertyCheck'
import { RegionDates } from '@/components/RegionDates'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { LANDLORD_FAQS } from '@/lib/faqs'
import { CATEGORIES, SERVICES, getService, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import { formatGBP } from '@/lib/pricing'
import { pageMeta, faqLd } from '@/lib/seo'
import { CATEGORY_IMAGE } from '@/lib/category-images'
import './home.css'

export const metadata = pageMeta({
  title: 'Landlord Services at Fixed Prices | Gas Safety, EICR, EPC, Inventories | Landlord Help',
  description:
    'Every landlord service priced up front: gas safety certificates, EICRs, EPCs, inventories, referencing and more. For landlords and letting agents. Request a quote in minutes.',
  path: '/',
  absolute: true,
})

const POPULAR = ['gas-safety', 'eicr', 'epc', 'inventory-handover', 'check-out', 'referencing-service', 'document-tenancy-checks']

/** Order and size of the picture wall: the safety certificates lead because every landlord needs them. */
const WALL = ['compliance', 'inventory', 'legal', 'marketing', 'referencing', 'insurance'] as const

export default function Home() {
  const popular = POPULAR.map((id) => getService(id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroFilm />
        <div className="hero__in">
          <h1 id="hero-title">Every rental job, priced.</h1>
          <p>Safety certificates, inventories, referencing and more, for landlords and letting agents. Book one job or all of them.</p>
          <div className="btn-row">
            <Link href="/quote" className="btn btn--sun">
              Get a quote
            </Link>
            <a href="#check" className="btn btn--white">
              See what your rental needs
            </a>
          </div>
        </div>
      </section>

      <PropertyCheck />

      <section className="rates-sec" aria-labelledby="price-title">
        <div className="rates-sec__pic" data-reveal="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/job-viewing.webp" alt="An agent showing a family around a kitchen" width={900} height={1100} loading="lazy" />
        </div>
        <div className="rates-sec__list">
          <h2 id="price-title">Prices for the essentials</h2>
          <ul>
            {popular.map((s) => (
              <li key={s.id} data-reveal="">
                <Link href={servicePath(s)}>
                  <span>{s.short}</span>
                  <strong>{headlinePrice(s)}</strong>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="btn btn--dark">
            See all {SERVICES.length} services
          </Link>
        </div>
      </section>

      <section className="wall-sec" aria-labelledby="cats-title">
        <div className="wrap">
          <h2 id="cats-title">From first advert to final deposit</h2>
          <ul className="wall">
            {WALL.map((id) => {
              const c = CATEGORIES.find((x) => x.id === id)
              if (!c) return null
              const prices = servicesIn(c.id).map((s) => s.price).filter((p): p is number => p !== null)
              return (
                <li key={id} className={`wall__${id}`} data-reveal="">
                  <Link href={`/services/${id}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={CATEGORY_IMAGE[id]} alt="" width={900} height={600} loading="lazy" decoding="async" />
                    <span className="wall__text">
                      <strong>{c.short}</strong>
                      <span>From {formatGBP(Math.min(...prices))}</span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="flow-sec" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title">You ask, we agree a price, it gets done</h2>
          <ol>
            <li data-reveal="">
              <h3>Ask</h3>
              <p>Pick the jobs, add the property and a date that suits. It takes three short steps.</p>
            </li>
            <li data-reveal="">
              <h3>Agree</h3>
              <p>We reply with the exact price and a booking date. Nothing is charged online, and nothing is booked until you say yes.</p>
            </li>
            <li data-reveal="">
              <h3>Done</h3>
              <p>A qualified engineer, assessor or clerk does the job. You get the certificate or report digitally, ready to send on.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="reg-sec" aria-labelledby="reg-title">
        <div className="wrap">
          <div data-reveal="">
            <h2 id="reg-title">The landlord register is open</h2>
            <p>
              Every private landlord in England must now register each property they let. You will be asked for gas, electrical and
              energy certificates, and not registering can mean a penalty of up to £7,000.
            </p>
            <p>
              <Link href="/guides/renters-rights-act-for-landlords">What else changed for landlords in 2026</Link>
            </p>
          </div>
          <RegionDates />
        </div>
      </section>

      <section className="agent-sec" aria-labelledby="agent-title">
        <div className="agent-sec__text" data-reveal="">
          <h2 id="agent-title">Letting agents, send us the list</h2>
          <p>
            Up to 10 properties in one request, your own reference on every job, and one invoice a month. Certificates and reports
            come back ready to pass to your landlords.
          </p>
          <div className="btn-row">
            <Link href="/trade-account" className="btn btn--sun">
              Open a trade account
            </Link>
            <Link href="/for-agents" className="btn btn--ghost">
              How outsourcing works
            </Link>
          </div>
        </div>
        <div className="agent-sec__pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/agents-office-desk.webp" alt="Two people working at desks in a letting office" width={1200} height={900} loading="lazy" />
        </div>
      </section>

      {/* REVIEWS: add real customer reviews here once they exist, with permission and a real source. */}

      <section className="sec" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <h2 id="faq-title" className="sec-title">
            Common questions
          </h2>
          <FaqList faqs={LANDLORD_FAQS} />
        </div>
      </section>

      <JsonLd data={faqLd(LANDLORD_FAQS)} />
    </>
  )
}
