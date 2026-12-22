import Link from 'next/link'
import { FaqList } from '@/components/FaqList'
import { HeroFilm } from '@/components/HeroFilm'
import { JsonLd } from '@/components/JsonLd'
import { ServiceSearch } from '@/components/ServiceSearch'
import { CATEGORY_CARD } from '@/lib/category-images'
import { LANDLORD_FAQS } from '@/lib/faqs'
import { pageMeta, faqLd } from '@/lib/seo'
import { CATEGORIES, getService, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import './home.css'

export const metadata = pageMeta({
  title: 'Landlord Services at Fixed Prices | Gas Safety, EICR, EPC, Inventories | Landlord Help',
  description:
    'Every landlord service priced up front: gas safety certificates, EICRs, EPCs, inventories, referencing and more. For landlords and letting agents. Request an estimate in minutes.',
  path: '/',
  absolute: true,
})

/** One tap from the first screen. */
const QUICK = ['gas-safety', 'eicr', 'epc', 'inventory-handover', 'referencing-service', 'document-tenancy-checks']

/** What every landlord must have comes first. */
const ORDER = ['compliance', 'inventory', 'referencing', 'legal', 'marketing', 'insurance'] as const

const FAQS = LANDLORD_FAQS.slice(0, 4)

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroFilm />
        <div className="hero__in">
          <h1 id="hero-title">Every rental job, priced.</h1>
          <p>Certificates, inventories, referencing and more, for landlords and letting agents.</p>
          <ServiceSearch />
          <ul className="quick" aria-label="Go straight to">
            {QUICK.map((id) => {
              const s = getService(id)
              return (
                s && (
                  <li key={id}>
                    <Link href={servicePath(s)}>{s.short}</Link>
                  </li>
                )
              )
            })}
          </ul>
        </div>
      </section>

      <section className="all" id="services" aria-labelledby="all-title">
        <div className="wrap">
          <div className="all__head">
            <h2 id="all-title">All services and prices</h2>
            <Link href="/what-you-need">Not sure what you need?</Link>
          </div>
          <ul className="groups">
            {ORDER.map((cid) => {
              const c = CATEGORIES.find((x) => x.id === cid)
              if (!c) return null
              return (
                <li key={cid} className="group">
                  <Link href={`/services/${cid}`} className="group__head">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={CATEGORY_CARD[cid]} alt="" width={960} height={640} loading="lazy" decoding="async" />
                    <h3>{c.short}</h3>
                  </Link>
                  <ul>
                    {servicesIn(c.id).map((s) => (
                      <li key={s.id}>
                        <Link href={servicePath(s)}>
                          <span>{s.short}</span>
                          <strong>{headlinePrice(s)}</strong>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="steps3" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title">How it works</h2>
          <ol>
            <li>
              <h3>Ask</h3>
              <p>Pick the jobs, add the property and a date that suits.</p>
            </li>
            <li>
              <h3>Agree</h3>
              <p>You see the total before you order, and we confirm the date with you.</p>
            </li>
            <li>
              <h3>Done</h3>
              <p>The job is carried out and you get the certificate or report digitally.</p>
            </li>
          </ol>
          <Link href="/quote" className="btn btn--dark">
            Request an estimate
          </Link>
        </div>
      </section>

      <section className="duo" aria-label="More help">
        <div>
          <h2>Letting agents</h2>
          <p>Send up to 10 properties in one request and get one invoice a month.</p>
          <Link href="/for-agents" className="btn btn--sun">
            How it works for agents
          </Link>
        </div>
        <div>
          <h2>Landlord register</h2>
          <p>Landlords in England must register every property they let. Check your region&rsquo;s deadline.</p>
          <Link href="/guides/register-your-rental-property" className="btn btn--dark">
            Check my deadline
          </Link>
        </div>
      </section>

      {/* REVIEWS: add real customer reviews here once they exist, with permission and a real source. */}

      <section className="sec" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <h2 id="faq-title" className="sec-title">
            Common questions
          </h2>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <JsonLd data={faqLd(FAQS)} />
    </>
  )
}
