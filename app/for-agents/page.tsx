import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
import { FaqList } from '@/components/FaqList'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { getService, headlinePrice, servicePath } from '@/lib/services'
import { AGENT_FAQS } from '@/lib/faqs'
import { breadcrumbLd, faqLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Outsourced Landlord Services for Letting Agents | Trade Accounts | Landlord Help',
  description:
    'Outsource inventories, safety certificates, referencing and more. Fixed prices, one monthly invoice, branded reports and bulk booking for letting and estate agents.',
  path: '/for-agents',
  absolute: true,
})

const BENEFITS = [
  {
    t: 'One invoice a month',
    d: 'Monthly invoicing for jobs done across your portfolio, instead of paying job by job.',
  },
  {
    t: 'Branded reports',
    d: 'Reports and certificates can be issued ready for you to pass on to your landlords and tenants. Ask us about adding your agency branding to reports.',
  },
  {
    t: 'Bulk and multi-property booking',
    d: 'Send a list of properties and services in one request, for example every gas safety renewal due this quarter.',
  },
  {
    t: 'Turnaround targets',
    d: 'Typical lead times are targets, not guarantees: gas safety checks from 2 working days, PAT testing with 5 days notice, referencing initial report usually within 24 hours and the full report in around 3 working days.',
  },
]

const FLOW = [
  { t: 'You send the job', d: 'One property or up to 10 in a request, with the services needed, your reference and any deadline.' },
  { t: 'We confirm price and date', d: 'You get the exact price for each property before anything is booked.' },
  { t: 'Access is arranged', d: 'Using the tenant contact or key details you give us, with proper notice to anyone living there.' },
  { t: 'The visit takes place', d: 'By a Gas Safe engineer, electrician, accredited assessor or clerk, depending on the job.' },
  { t: 'You receive the documents', d: 'Certificates and reports come back digitally, ready to send on and file.' },
  { t: 'Problems are flagged', d: 'If a certificate is unsatisfactory you hear what is wrong and what has to happen next, with the legal deadline.' },
]

const RATES = ['inventory-handover', 'check-out', 'mid-tenancy-inspection', 'gas-safety', 'eicr', 'epc', 'referencing-service', 'photos-floorplans']

const RRA = [
  {
    t: 'Tenancy templates',
    d: 'New tenancies are rolling, and tenants must get the required written information before they agree. Missing it can mean a penalty of up to £7,000.',
  },
  {
    t: 'Possession',
    d: 'Section 21 no-fault notices have ended in England, so possession relies on Section 8 grounds and Form 3A, backed by rent records, inspection reports and condition reports.',
  },
  {
    t: 'Rent increases',
    d: 'Increases follow the section 13 process: once a year, with at least two months’ notice. Rent review clauses no longer work.',
  },
  {
    t: 'Advertising and offers',
    d: 'Advertise a clear asking rent and do not invite or accept offers above it. Never take rent before the agreement is signed, and no more than one month before the tenancy starts.',
  },
  {
    t: 'Fair treatment',
    d: 'Do not refuse or discourage tenants because they have children or receive benefits, in adverts, policies or conversations.',
  },
  {
    t: 'Pets',
    d: 'Have a process for pet requests and for reasonable decisions, with reasons recorded.',
  },
  {
    t: 'Evidence on file',
    d: 'Keep dated inventories, inspection reports and check-out reports for every tenancy. They support deposit claims and possession cases.',
  },
  {
    t: 'New registers and redress',
    d: 'The landlord register opened on 15 December 2026 and is rolling out by region. Landlords must start and pay for each registration themselves, so tell your clients early. The landlord ombudsman is expected in 2028.',
  },
]

export default function ForAgentsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'For agents' }]}
        title="Outsource your lettings jobs"
        subtitle="Fixed prices, branded reports, one invoice. Send us the jobs your team does not have time for."
        image="/images/agents-office-desk.webp"
        imageAlt="Two people working at desks in a letting office"
        ctas={[
          { label: 'Open a trade account', href: '/trade-account' },
          { label: 'Request an estimate', href: '/quote?audience=agent', variant: 'ghost' },
        ]}
      />

      <section className="sec sec--navy on-dark" aria-labelledby="ben-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="ben-title" className="sec-title">
              What a trade account gives you
            </h2>
          </div>
          <ul className="benefit-grid">
            {BENEFITS.map((b, i) => (
              <li key={b.t} className="benefit" data-reveal="" style={{ '--d': Math.min(i, 3) } as CSSProperties}>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="flow-title">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="flow-title" className="sec-title">
              From instruction to report
            </h2>
            <p className="sec-sub">What happens after you send us a job, so you know what to tell your landlord and tenant.</p>
          </div>
          <ol className="stepper stepper--wide">
            {FLOW.map((f) => (
              <li key={f.t}>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--light" id="rate-card" aria-labelledby="rate-title" style={{ scrollMarginTop: 'var(--nav-h)' }}>
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="rate-title" className="sec-title">
              Prices for everyday jobs
            </h2>
            <p className="sec-sub">
              Prices marked &ldquo;from&rdquo; depend on the property.
            </p>
          </div>
          <table className="rates">
            <caption className="sr-only">Prices for everyday services</caption>
            <thead>
              <tr>
                <th scope="col">Service</th>
                <th scope="col">Price</th>
              </tr>
            </thead>
            <tbody>
              {RATES.map((id) => getService(id)).map(
                (s) =>
                  s && (
                    <tr key={s.id}>
                      <th scope="row">
                        <Link href={servicePath(s)}>{s.short}</Link>
                      </th>
                      <td>{headlinePrice(s)}</td>
                    </tr>
                  ),
              )}
            </tbody>
          </table>
          <Link href="/services" className="btn btn--outline">
            See all services and prices
          </Link>
        </div>
      </section>

      <section className="sec" aria-labelledby="rra-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="rra-title" className="sec-title">
              Renters&rsquo; Rights Act checklist for agents
            </h2>
          </div>
          <p className="review-note">
            A starting checklist, not legal advice. The Act is being brought in in stages, so check GOV.UK for the
            current position.
          </p>
          <ul className="rra">
            {RRA.map((r) => (
              <li key={r.t} >
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </li>
            ))}
          </ul>
          <p className="sec-sub">
            Inventories, inspections and check-out reports are the evidence these rules lean on.{' '}
            <Link href="/services/inventory" className="textlink">See inventory and inspection services</Link>.
          </p>
        </div>
      </section>

      <section className="sec sec--light" aria-labelledby="agent-faq">
        <div className="wrap faq-layout">
          <h2 id="agent-faq" className="sec-title">
            Questions agents ask
          </h2>
          <FaqList faqs={AGENT_FAQS} />
        </div>
      </section>

      <CtaBand
        title="Send us your first job."
        text="Open a trade account, or send a one-off request and see how it works."
        primary={{ href: '/trade-account', label: 'Open a trade account' }}
        secondary={{ href: '/quote?audience=agent', label: 'Request an estimate' }}
      />
      <JsonLd data={faqLd(AGENT_FAQS)} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'For agents', path: '/for-agents' }])} />
    </>
  )
}
