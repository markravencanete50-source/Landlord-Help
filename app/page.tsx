import Link from 'next/link'
import type { CSSProperties } from 'react'
import { HeroForm } from '@/components/HeroPanel'
import { RateCard } from '@/components/RateCard'
import { PriceFigure } from '@/components/PriceFigure'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CATEGORIES, getService, headlinePrice, servicePath, servicesIn } from '@/lib/services'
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
    a: 'Agents on a trade account get a lower price on every service, one monthly invoice and bulk booking across properties. The trade discount is currently shown as a placeholder and is confirmed when your account is set up.',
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

export default function Home() {
  const strip = STRIP.map((id) => getService(id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div>
            <h1 id="hero-title" data-reveal="">
              Every landlord service, priced up front and booked in minutes
            </h1>
            <p className="hero__sub" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
              Gas safety, EICRs, EPCs, inventories, referencing and more. One service at a time, at a fixed price, with
              no management fee.
            </p>
            <div data-reveal="" style={{ '--d': 2 } as CSSProperties}>
              <HeroForm />
            </div>
          </div>
          <RateCard />
        </div>
      </section>

      <section className="strip" aria-label="Popular services and prices">
        <div className="wrap">
          <p className="strip__intro" data-reveal="">
            The jobs landlords book most, at the prices we charge.
          </p>
          <ul className="strip__list">
            {strip.map((s, i) => (
              <li key={s.id} data-reveal="" style={{ '--d': i } as CSSProperties}>
                <Link href={servicePath(s)} className="strip__item">
                  <span className="n">
                    <PriceFigure service={s} />
                  </span>
                  <span className="l">
                    {s.short}
                    {s.from ? ', from' : ''}
                    {s.unit ? `, ${s.unit}` : ''}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="cats-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="cats-title" className="head">
              Six groups of jobs, each priced on its own
            </h2>
          </div>
          <ul className="cats">
            {CATEGORIES.map((c) => (
              <li key={c.id} data-reveal="">
                <div>
                  <h3>
                    <Link href={`/services/${c.id}`}>{c.title}</Link>
                  </h3>
                  <p className="blurb">{c.blurb}</p>
                </div>
                <ul>
                  {servicesIn(c.id).map((s) => (
                    <li key={s.id}>
                      <Link href={servicePath(s)}>
                        <span className="nm">{s.short}</span>
                        <span className="pr">{headlinePrice(s)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--paper2" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="sr-only">
            How it works
          </h2>
          <ol className="steps">
            <li data-reveal="">
              <h3>Pick what you need.</h3>
              <p>Choose one service or several, add the property postcode and your preferred date.</p>
            </li>
            <li data-reveal="" style={{ '--d': 1 } as CSSProperties}>
              <h3>We confirm price and date.</h3>
              <p>Our team replies with the exact price and a booking date. No payment is taken online.</p>
            </li>
            <li data-reveal="" style={{ '--d': 2 } as CSSProperties}>
              <h3>The job is done and the report arrives.</h3>
              <p>Certificates and reports are issued digitally, ready to store and share with tenants.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec sec--green on-dark" aria-labelledby="agents-title">
        <div className="wrap split">
          <div data-reveal="">
            <h2 id="agents-title" className="head" style={{ maxWidth: '14ch' }}>
              Outsource your lettings jobs. Fixed prices, branded reports, one invoice.
            </h2>
            <p className="lead" style={{ marginTop: 24 }}>
              A trade account gives your agency lower prices, monthly invoicing and bulk booking across every
              property you manage.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/trade-account" className="btn">
                Open a trade account
              </Link>
              <Link href="/for-agents" className="btn btn--ghost">
                See the agent rate card
              </Link>
            </div>
          </div>
          <ul className="facts" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            <li>
              Trade pricing on every service
              <span>A lower price than the landlord rate, shown side by side on each service page.</span>
            </li>
            <li>
              One invoice a month
              <span>Monthly invoicing instead of paying job by job.</span>
            </li>
            <li>
              Book many properties at once
              <span>Send a list of properties and services in one request.</span>
            </li>
            <li>
              Turnaround targets, not vague promises
              <span>Typical lead times are stated on each service where we have them.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="landlords-title">
        <div className="wrap split split--even">
          <div data-reveal="">
            <h2 id="landlords-title" className="head" style={{ maxWidth: '14ch' }}>
              Landlords: pay for the job, not a percentage of the rent.
            </h2>
          </div>
          <div data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            <p className="lead">
              If you manage your own lettings you still need the certificates, the inventory and the paperwork. Book
              only what you need, when you need it.
            </p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link href="/for-landlords" className="btn btn--dark">
                What you need before you let
              </Link>
              <Link href="/pricing" className="btn btn--ghost">
                See all prices
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/*
        REVIEWS PLACEHOLDER
        Add real customer reviews here once they exist (with permission and a real source).
        Do not add invented reviews, star ratings, counts or third-party logos.
      */}

      <section className="sec sec--paper2" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="faq-title" className="head">
              Questions
            </h2>
          </div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <section className="sec sec--green cta on-dark" aria-labelledby="cta-title">
        <div className="wrap">
          <h2 id="cta-title" data-reveal="">
            Book the next job today.
          </h2>
          <div className="cta__row">
            <p data-reveal="">{SITE_TAGLINE}.</p>
            <Link href="/quote" className="btn" data-reveal="">
              Get a quote
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={faqLd(HOME_FAQS)} />
    </>
  )
}
