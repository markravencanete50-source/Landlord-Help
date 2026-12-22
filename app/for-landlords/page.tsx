import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
import { CtaBand } from '@/components/ServiceCta'
import { getService, headlinePrice, servicePath } from '@/lib/services'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Landlord Legal Checklist Before You Let | Landlord Help',
  description:
    'What the law asks of landlords in England before letting: gas, EICR, EPC, deposit, written information, the register and right to rent, with prices.',
  path: '/for-landlords',
  absolute: true,
})

const CHECKLIST: { t: string; d: string; service?: string; guide?: string }[] = [
  { t: 'Gas safety record (CP12)', d: 'Every year, for each gas appliance. Give a copy to the tenant before they move in.', service: 'gas-safety', guide: '/guides/landlord-gas-safety-rules' },
  { t: 'Electrical safety report (EICR)', d: 'At least every 5 years in England, with a copy to the tenant before they move in.', service: 'eicr', guide: '/guides/eicr-every-five-years' },
  { t: 'Energy Performance Certificate (EPC)', d: 'Valid for 10 years. Needed before you market the property, and generally a rating of E or above for a new let in England and Wales.', service: 'epc', guide: '/guides/epc-minimum-rating-e' },
  { t: 'Smoke and carbon monoxide alarms', d: 'A smoke alarm on every floor with a living space, and a carbon monoxide alarm in any living space with a boiler, fire or stove (gas cookers are excluded). Check they work on the day the tenancy starts.' },
  { t: 'Deposit protection', d: 'Protect the deposit in a government-approved scheme within 30 days and give the tenant the prescribed information. The cap is five weeks\u2019 rent, or six if the yearly rent is £50,000 or more.' },
  { t: 'Written information for the tenant', d: 'Since 1 May 2026, new tenants must be given specific written details of the tenancy before they agree to it. This replaced the How to Rent guide.', service: 'document-tenancy-checks', guide: '/guides/renters-rights-act-for-landlords' },
  { t: 'Right to rent checks', d: 'In England you must check that adult tenants have the right to rent before the tenancy starts, and keep a record.' },
  { t: 'A correct tenancy agreement', d: 'Prepared for the tenancy rules that apply to your property.', service: 'document-tenancy-checks' },
  { t: 'Referencing', d: 'Check affordability and history for every adult tenant and any guarantor.', service: 'referencing-service' },
  { t: 'An inventory and handover', d: 'A dated, photographed record signed by the tenant is your best evidence if the deposit is disputed.', service: 'inventory-handover', guide: '/guides/deposit-dispute-evidence' },
  { t: 'The landlord register', d: 'Landlords in England must register themselves and each let property. It is opening region by region until November 2027 and costs £65 a year per property.', guide: '/guides/register-your-rental-property' },
  { t: 'Licensing', d: 'Check with your local council whether the property needs a selective or HMO licence.' },
  { t: 'Landlord insurance', d: 'A standard home policy usually does not cover a let property.', service: 'building-contents' },
]

export default function ForLandlordsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'For landlords' }]}
        title="What you need before you let"
        subtitle="A checklist of the legal essentials for a rental property in England, and a fixed price for each job that needs doing."
        aside={
          <div className="pricebox">
            <div>
              <span className="lbl">Management fee</span>
              <span className="big">None</span>
            </div>
            <p className="pricebox__note">
              You pay only for the services you book. Nothing is taken from your rent, and there is no management agreement.
            </p>
            <div className="btn-row">
              <Link href="/quote?audience=landlord" className="btn">Request an estimate</Link>
            </div>
          </div>
        }
      />

      <section className="sec sec--light" aria-labelledby="check-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <h2 id="check-title" className="sec-title">
              The legal checklist
            </h2>
          </div>
          <p className="review-note">
            General information for England, not legal advice. Rules differ in Wales, Scotland and Northern Ireland and
            can change, so check GOV.UK.
          </p>
          <ul className="check-list">
            {CHECKLIST.map((c, i) => {
              const s = c.service ? getService(c.service) : undefined
              return (
                <li key={c.t} className="check-row" data-reveal="" style={{ '--d': i % 2 } as CSSProperties}>
                  <span className="check-row__n">{i + 1}</span>
                  <div className="check-row__main">
                    <h3>{c.t}</h3>
                    <p>
                      {c.d}
                      {s && c.guide && (
                        <>
                          {' '}
                          <Link href={c.guide} className="textlink">
                            Read the rules<span className="sr-only"> on {c.t}</span>
                          </Link>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="check-row__side">
                    {s ? (
                      <>
                        <Link href={servicePath(s)} className="textlink">
                          {s.name}
                        </Link>
                        <span className="check-row__price">{headlinePrice(s)}</span>
                      </>
                    ) : c.guide ? (
                      <Link href={c.guide} className="textlink">
                        Dates, fee and documents
                      </Link>
                    ) : (
                      <span className="soft small">You can arrange this yourself.</span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Pay for the job, not the percentage."
        text="Choose only what you need and we confirm the price and the date."
        primary={{ href: '/quote?audience=landlord', label: 'Request an estimate' }}
        secondary={{ href: '/guides/cost-of-letting-a-property', label: 'See what it all costs' }}
      />
    </>
  )
}
