import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Outsourced Landlord Services for Letting Agents | Trade Pricing | Landlord Help',
  description:
    'Outsource inventories, safety certificates, referencing and more. Trade pricing, one monthly invoice, branded reports and bulk booking for letting and estate agents.',
  path: '/for-agents',
  absolute: true,
})

const BENEFITS = [
  {
    t: 'Trade pricing on every service',
    d: `A lower price than the landlord rate on every service we sell. The rate card below shows both side by side. Your trade rate is confirmed when your account is set up.`,
  },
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

const RRA = [
  {
    t: 'Tenancy templates',
    d: 'Check your agreements and processes reflect periodic assured tenancies, since fixed terms no longer work as before.',
  },
  {
    t: 'Possession',
    d: 'Section 21 no-fault notices have ended in England, so possession relies on Section 8 grounds and good evidence: rent records, inspection reports and condition reports.',
  },
  {
    t: 'Rent increases',
    d: 'Increases follow the statutory process, once a year, with proper notice. Rent review clauses in agreements do not replace it.',
  },
  {
    t: 'Advertising and offers',
    d: 'Advertise a clear asking rent and do not invite or accept offers above it. Limit rent in advance to what the law allows.',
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
    d: 'Check GOV.UK for the dates landlords and agents must join the new property database and landlord ombudsman.',
  },
]

export default function ForAgentsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'For agents' }]}
        eyebrow="Trade accounts for letting agents"
        title="Outsource your lettings jobs"
        subtitle="Fixed prices, branded reports, one invoice. Send us the jobs your team does not have time for."
        image="/images/Background_of_the_services.webp"
        imageAlt="An adviser going through paperwork with two clients"
        ctas={[
          { label: 'Open a trade account', href: '/trade-account' },
          { label: 'Get a quote', href: '/quote?audience=agent', variant: 'ghost' },
        ]}
        float={{ label: 'Trade pricing', value: 'Every service', sub: 'One invoice a month' }}
      />

      <section className="sec sec--navy on-dark" aria-labelledby="ben-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <span className="kicker">Trade account</span>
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

      <section className="sec sec--light" id="rate-card" aria-labelledby="rate-title" style={{ scrollMarginTop: 'var(--nav-h)' }}>
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <span className="kicker">Prices</span>
            <h2 id="rate-title" className="sec-title">
              Rate card
            </h2>
            <p className="sec-sub">
              Landlord price against trade price. Prices marked &ldquo;from&rdquo; depend on the property.
            </p>
          </div>
          <div className="tablewrap" data-reveal="">
            <table className="rates">
              <caption className="sr-only">Landlord and trade prices</caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col" className="num">Landlord price</th>
                  <th scope="col" className="num">Trade price</th>
                </tr>
              </thead>
              {CATEGORIES.map((c) => (
                <tbody key={c.id}>
                  <tr className="group">
                    <th scope="colgroup" colSpan={3}>{c.title}</th>
                  </tr>
                  {servicesIn(c.id).map((s) => (
                    <tr key={s.id}>
                      <td><Link href={servicePath(s)}>{s.name}</Link></td>
                      <td className="num">{headlinePrice(s)}</td>
                      <td className="num col-trade">{s.price === null ? 'Quote' : headlinePrice(s, 'agent')}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="rra-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <span className="kicker">Checklist</span>
            <h2 id="rra-title" className="sec-title">
              Renters&rsquo; Rights Act checklist for agents
            </h2>
          </div>
          <p className="review-note">
            A starting checklist, not legal advice. The Act is being brought in in stages, so check GOV.UK for the
            current position. (Owner: review before launch.)
          </p>
          <ul className="audience-cols" style={{ marginTop: 0 }}>
            {RRA.map((r, i) => (
              <li key={r.t} className="info-card" data-reveal="" style={{ '--d': i % 2 } as CSSProperties}>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 24, fontSize: 15 }}>
            Inventories, inspections and check-out reports are the evidence these rules lean on.{' '}
            <Link href="/services/inventory" className="textlink">See inventory and inspection services</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Send us your first job."
        text="Open a trade account, or send a one-off request and see how it works."
        primary={{ href: '/trade-account', label: 'Open a trade account' }}
        secondary={{ href: '/quote?audience=agent', label: 'Get a quote' }}
      />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'For agents', path: '/for-agents' }])} />
    </>
  )
}
