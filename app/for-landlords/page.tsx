import Link from 'next/link'
import type { CSSProperties } from 'react'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { getService, headlinePrice, servicePath } from '@/lib/services'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'What Landlords Need Before Letting | Legal Checklist | Landlord Help',
  description:
    'A plain-English checklist for private landlords in England: gas safety, EICR, EPC, deposit protection, How to Rent guide and right to rent. Book each job with no management fee.',
  path: '/for-landlords',
  absolute: true,
})

const CHECKLIST: { t: string; d: string; service?: string }[] = [
  { t: 'Gas safety record (CP12)', d: 'Every year, for each gas appliance. Give a copy to the tenant before they move in.', service: 'gas-safety' },
  { t: 'Electrical safety report (EICR)', d: 'At least every 5 years in England, with a copy to the tenant before they move in.', service: 'eicr' },
  { t: 'Energy Performance Certificate (EPC)', d: 'Valid for 10 years. Needed before you market the property, and generally a rating of E or above for a new let in England and Wales.', service: 'epc' },
  { t: 'Smoke and carbon monoxide alarms', d: 'Working smoke alarms on each floor, and carbon monoxide alarms where the rules require them. Test them at the start of each tenancy.' },
  { t: 'Deposit protection', d: 'Protect the deposit in a government-approved scheme within 30 days and give the tenant the prescribed information. There is a cap on how much you can take.' },
  { t: 'The How to Rent guide', d: 'Give new tenants the current version of the government\u2019s How to Rent guide.' },
  { t: 'Right to rent checks', d: 'In England you must check that adult tenants have the right to rent before the tenancy starts, and keep a record.' },
  { t: 'A correct tenancy agreement', d: 'Prepared for the tenancy rules that apply to your property.', service: 'document-tenancy-checks' },
  { t: 'Referencing', d: 'Check affordability and history for every adult tenant and any guarantor.', service: 'referencing-service' },
  { t: 'An inventory and handover', d: 'A dated, photographed record signed by the tenant is your best evidence if the deposit is disputed.', service: 'inventory-handover' },
  { t: 'Licensing', d: 'Check with your local council whether the property needs a selective or HMO licence.' },
  { t: 'Landlord insurance', d: 'A standard home policy usually does not cover a let property.', service: 'building-contents' },
]

export default function ForLandlordsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'For landlords' }]}
        eyebrow="Private landlords"
        title="What you need before you let"
        subtitle="A checklist of the legal essentials for a rental property in England, and a fixed price for each job that needs doing."
        aside={
          <div className="pricebox">
            <div>
              <span className="lbl">Management fee</span>
              <span className="big">None</span>
            </div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.75)' }}>
              You pay only for the services you book. Nothing is taken from your rent, and there is no management agreement.
            </p>
            <div className="btn-row">
              <Link href="/quote?audience=landlord" className="btn">Get a quote</Link>
            </div>
          </div>
        }
      />

      <section className="sec sec--light" aria-labelledby="check-title">
        <div className="wrap">
          <div className="sec-head" data-reveal="">
            <span className="kicker">Checklist</span>
            <h2 id="check-title" className="sec-title">
              The legal checklist
            </h2>
          </div>
          <p className="review-note">
            General information for England, not legal advice. Rules differ in Wales, Scotland and Northern Ireland and
            can change, so check GOV.UK. (Owner: review before launch.)
          </p>
          <ul className="check-list">
            {CHECKLIST.map((c, i) => {
              const s = c.service ? getService(c.service) : undefined
              return (
                <li key={c.t} className="check-row" data-reveal="" style={{ '--d': i % 2 } as CSSProperties}>
                  <span className="check-row__n">{i + 1}</span>
                  <div className="check-row__main">
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                  <div className="check-row__side">
                    {s ? (
                      <>
                        <Link href={servicePath(s)} className="textlink">
                          {s.name}
                        </Link>
                        <span className="check-row__price">{headlinePrice(s)}</span>
                      </>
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
        primary={{ href: '/quote?audience=landlord', label: 'Get a quote' }}
        secondary={{ href: '/guides', label: 'Read the guides' }}
      />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'For landlords', path: '/for-landlords' }])} />
    </>
  )
}
