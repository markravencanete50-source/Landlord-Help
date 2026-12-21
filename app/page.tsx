import Link from 'next/link'
import type { CSSProperties } from 'react'
import { HeroForm } from '@/components/HeroPanel'
import { CategoryRail } from '@/components/CategoryRail'
import type { RailItem } from '@/components/CategoryRail'
import { PriceFigure } from '@/components/PriceFigure'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CATEGORIES, getCategory, getService, servicePath, servicesIn } from '@/lib/services'
import { pageMeta, faqLd } from '@/lib/seo'
import { SITE_TAGLINE } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Landlord Services at Fixed Prices | Gas Safety, EICR, EPC, Inventories | Landlord Help',
  description:
    'Every landlord service priced up front: gas safety certificates, EICRs, EPCs, inventories, referencing and more. Trade pricing for letting agents. Request a quote in minutes.',
  path: '/',
  absolute: true,
})

const STRIP = ['gas-safety', 'epc', 'eicr', 'check-out', 'referencing-service']

const LOOKS: Record<string, { image: string; accent: string }> = {
  inventory: { image: '/images/editorial/how-to-inspect-a-rental-property.webp', accent: '#2563eb' },
  marketing: { image: '/images/editorial/how-to-prepare-your-property-for-tenants.webp', accent: '#7c3aed' },
  referencing: { image: '/images/editorial/how-to-find-and-check-a-tenant.webp', accent: '#0e7490' },
  compliance: { image: '/images/editorial/how-to-complete-landlord-safety-checks.webp', accent: '#16a34a' },
  legal: { image: '/images/editorial/eviction-notices-and-tenant-rights.webp', accent: '#b45309' },
}
const FALLBACK_LOOK = { image: '/images/Background_of_the_services.webp', accent: '#2563eb' }

const HOME_FAQS = [
  {
    q: 'Do you charge a management fee?',
    a: 'No. Landlord Help sells individual services. You pay the price shown for the job you book, and nothing is taken from your rent.',
  },
  {
    q: 'Who carries out the work?',
    a: 'The jobs are delivered by the House of Lettings team and its qualified engineers, assessors and inventory clerks. Gas safety checks are carried out by Gas Safe registered engineers.',
  },
  {
    q: 'How does booking work?',
    a: 'You send a quote request with the services, the property and your preferred date. Our team confirms the price and the date with you. Nothing is charged online.',
  },
  {
    q: 'What is the trade price for letting agents?',
    a: 'Agents on a trade account get a lower price on every service, one monthly invoice and bulk booking across properties. Your trade rate is confirmed when your account is set up.',
  },
  {
    q: 'Are the prices final?',
    a: 'Prices marked "from" depend on the size and location of the property, and some services are quoted per case. We confirm the exact price before you commit.',
  },
  {
    q: 'Which parts of the UK do you cover?',
    a: 'Enter the property postcode on the quote form and we will confirm whether we can cover it. Legal information on this site is written for England unless stated.',
  },
]

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

const WHY = [
  {
    t: 'Prices you can see',
    d: 'Every service has its own price, on its own page and in one table. Prices marked "from" are starting rates.',
    icon: <path d="M12 2v20M17 6.5C17 4.6 14.8 3.5 12 3.5S7 4.6 7 6.5 9.2 9.5 12 10s5 1.5 5 3.5-2.2 3-5 3-5-1.1-5-3" />,
  },
  {
    t: 'Qualified people on the job',
    d: 'Gas safety checks are carried out by Gas Safe registered engineers, and electrical reports by qualified electricians.',
    icon: <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5" />,
  },
  {
    t: 'Digital certificates and reports',
    d: 'Certificates and reports are issued digitally, ready to store and share with tenants.',
    icon: <path d="M7 3h7l4 4v14H7V3zM14 3v4h4M10 12h5M10 16h5" />,
  },
]

const HOW = [
  {
    role: 'For landlords',
    steps: [
      { t: 'Pick what you need', d: 'Choose one service or several, add the property postcode and your preferred date.' },
      { t: 'We confirm price and date', d: 'Our team replies with the exact price and a booking date. No payment is taken online.' },
      { t: 'The job is done', d: 'Certificates and reports are issued digitally, ready to store and share with tenants.' },
    ],
  },
  {
    role: 'For letting agents',
    steps: [
      { t: 'Open a trade account', d: 'Tell us about your agency. Your trade rate is confirmed when the account is set up.' },
      { t: 'Send the jobs', d: 'Book one job or a list of properties and services in a single request.' },
      { t: 'One invoice a month', d: 'Reports and certificates come back digitally, with monthly invoicing instead of paying job by job.' },
    ],
  },
]

export default function Home() {
  const strip = STRIP.map((id) => getService(id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  const rail: RailItem[] = CATEGORIES.map((c) => {
    const look = LOOKS[c.id] ?? FALLBACK_LOOK
    const prices = servicesIn(c.id)
      .map((s) => s.price)
      .filter((p): p is number => p !== null)
    return { id: c.id, title: c.title, blurb: c.blurb, image: look.image, accent: look.accent, from: prices.length ? Math.min(...prices) : null }
  })
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="home-hero__shade" aria-hidden="true" />
        <div className="home-hero__in">
          <h1 id="hero-title">
            Every landlord service, <span>priced up front and booked in minutes</span>
          </h1>
          <p className="home-hero__sub">
            Gas safety, EICRs, EPCs, inventories, referencing and more. One service at a time, at a fixed price, with no
            management fee.
          </p>
          <div className="home-hero__form">
            <HeroForm />
          </div>
          <div className="home-hero__btns">
            <Link href="/services" className="btn">
              See all services
            </Link>
            <Link href="/pricing" className="btn">
              See all prices
            </Link>
            <Link href="/trade-account" className="btn">
              Trade account
            </Link>
          </div>
        </div>
      </section>

      <section className="hp-price" aria-labelledby="price-title">
        <div className="hp-price-bg" aria-hidden="true" />
        <div className="hp-price-shade" aria-hidden="true" />
        <div className="hp-price-in">
          <div className="hp-price-head">
            <div className="hp-price-kicker">Popular prices</div>
            <h2 id="price-title">The jobs landlords book most, at the prices we charge</h2>
            <p>Fixed prices for the essentials. Switch to trade prices on any service page if you are a letting agent.</p>
          </div>
          <ul className="hp-price-grid">
            {strip.map((s, i) => (
              <li key={s.id} data-reveal="" style={{ '--d': i } as CSSProperties}>
                <Link href={servicePath(s)} className={`hp-price-card${s.popular && i === 0 ? ' hot' : ''}`}>
                  {s.popular && i === 0 && <span className="hp-price-tag">Popular</span>}
                  <div className="hp-price-kind">{getCategory(s.category)?.short}</div>
                  <div className="hp-price-fig">
                    <PriceFigure service={s} />
                  </div>
                  <div className="hp-price-sub">
                    {s.price === null ? 'Quoted per case' : `${s.from ? 'Starting price' : 'Fixed price'}${s.unit ? `, ${s.unit}` : ''}`}
                  </div>
                  <div className="hp-price-name">{s.short}</div>
                  <div className="hp-price-more">View details &rarr;</div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="hp-price-ctas">
            <Link href="/pricing" className="btn">
              View full pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="hs" aria-labelledby="cats-title">
        <div className="hs-in">
          <div className="hs-head">
            <div>
              <div className="hs-kicker">Pay as you go</div>
              <h2 id="cats-title">Landlord Services</h2>
              <p>Need one thing done? Book a single service, each priced on its own. Prices include VAT where it applies.</p>
            </div>
            <Link href="/services" className="hs-all">
              See all services &rarr;
            </Link>
          </div>
          <CategoryRail items={rail} />
        </div>
      </section>

      <section style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f3f4f6 100%)', overflow: 'hidden' }}>
        <div className="hp-guide">
          <div className="hp-svc-row" data-reveal="">
            <div className="hp-svc-copy">
              <span className="hp-svc-kicker">For letting agents</span>
              <h2 className="hp-svc-title">Outsource your lettings jobs.</h2>
              <p className="hp-svc-lead">Fixed prices, branded reports, one invoice.</p>
              <p className="hp-svc-body">
                A trade account gives your agency lower prices, monthly invoicing and bulk booking across every property you
                manage.
              </p>
              <ul className="hp-svc-points">
                {['Trade pricing on every service', 'One invoice a month', 'Book many properties in one request'].map((p) => (
                  <li key={p}>
                    <span className="hp-ptick">
                      <Tick />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="hp-svc-cta btn-row">
                <Link href="/trade-account" className="btn">
                  Open a trade account
                </Link>
                <Link href="/for-agents" className="btn btn--outline">
                  See the agent rate card
                </Link>
              </div>
            </div>
            <div className="hp-svc-visual">
              <div className="hp-vis hp-vis--hot">
                <span className="hp-orb" aria-hidden="true" />
                <div className="hp-vis-top">
                  <span className="hp-vis-kind">Trade account</span>
                </div>
                <div className="hp-vis-price">
                  <span className="hp-vis-fee">Trade prices</span>
                </div>
                <div className="hp-vis-note">A lower price than the landlord rate on every service</div>
                <div className="hp-vis-div" />
                <div className="hp-vis-label">What you get</div>
                <ul className="hp-vis-list">
                  {[
                    'Landlord and trade prices side by side',
                    'Monthly invoicing instead of job by job',
                    'Send a list of properties and services at once',
                    'Typical lead times stated on each service',
                  ].map((p) => (
                    <li key={p} className="hp-vis-item">
                      <span className="hp-vis-tick">
                        <Tick />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="hp-svc-row hp-rev" data-reveal="">
            <div className="hp-svc-copy">
              <span className="hp-svc-kicker">For landlords</span>
              <h2 className="hp-svc-title">Pay for the job, not a percentage of the rent.</h2>
              <p className="hp-svc-lead">Book only what you need, when you need it.</p>
              <p className="hp-svc-body">
                If you manage your own lettings you still need the certificates, the inventory and the paperwork. Each one
                has a fixed price you can see before you ask.
              </p>
              <ul className="hp-svc-points">
                {['No management fee', 'Nothing is charged online', 'Price and date confirmed before you commit'].map((p) => (
                  <li key={p}>
                    <span className="hp-ptick">
                      <Tick />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="hp-svc-cta btn-row">
                <Link href="/for-landlords" className="btn">
                  What you need before you let
                </Link>
                <Link href="/pricing" className="btn btn--outline">
                  See all prices
                </Link>
              </div>
            </div>
            <div className="hp-svc-visual">
              <div className="hp-vis">
                <span className="hp-orb" aria-hidden="true" />
                <div className="hp-vis-top">
                  <span className="hp-vis-kind">For landlords</span>
                </div>
                <div className="hp-vis-price">
                  <span className="hp-vis-fee">&pound;0</span>
                  <span className="hp-vis-per">management fee</span>
                </div>
                <div className="hp-vis-note">Nothing is taken from your rent</div>
                <div className="hp-vis-div" />
                <div className="hp-vis-label">What you get</div>
                <ul className="hp-vis-list">
                  {[
                    'One fixed price per service',
                    'Qualified engineers, assessors and clerks',
                    'Certificates and reports issued digitally',
                    'A clear, no pressure process',
                  ].map((p) => (
                    <li key={p} className="hp-vis-item">
                      <span className="hp-vis-tick">
                        <Tick />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--light" aria-labelledby="why-title">
        <div className="wrap">
          <div className="sec-head sec-head--center" data-reveal="">
            <span className="kicker">Why Landlord Help</span>
            <h2 id="why-title" className="sec-title">
              Straightforward landlord services
            </h2>
          </div>
          <ul className="services-grid">
            {WHY.map((w, i) => (
              <li key={w.t} className="service-card" data-reveal="" style={{ '--d': i } as CSSProperties}>
                <span className="service-card__ico">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {w.icon}
                  </svg>
                </span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*
        REVIEWS PLACEHOLDER
        Add real customer reviews here once they exist (with permission and a real source).
        Do not add invented reviews, star ratings, counts or third-party logos.
      */}

      <section className="sec" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <span className="kicker">How it works</span>
            <h2 id="how-title" className="sec-title">
              Simple, Direct, Transparent
            </h2>
          </div>
          <div className="how-grid">
            {HOW.map((col) => (
              <div key={col.role}>
                <div className="how-role">{col.role}</div>
                {col.steps.map((st, i) => (
                  <div key={st.t} className="how-step" data-reveal="" style={{ '--d': i } as CSSProperties}>
                    <div className="step-num">{i + 1}</div>
                    <div>
                      <h3>{st.t}</h3>
                      <p>{st.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--light" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="sec-head sec-head--center" data-reveal="">
            <span className="kicker">Questions</span>
            <h2 id="faq-title" className="sec-title">
              Frequently asked questions
            </h2>
          </div>
          <FaqList faqs={HOME_FAQS} center />
        </div>
      </section>

      <section className="cta-band on-dark" aria-labelledby="cta-title">
        <div className="cta-banner" data-reveal="">
          <div>
            <h2 id="cta-title">
              Book the next job <span>today.</span>
            </h2>
            <p>{SITE_TAGLINE}.</p>
          </div>
          <div className="cta-banner-btns">
            <Link href="/quote" className="btn">
              Get a quote
            </Link>
            <Link href="/services" className="btn btn--ghost">
              See all services
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={faqLd(HOME_FAQS)} />
    </>
  )
}
