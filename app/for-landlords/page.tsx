import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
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
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'For landlords' }]} />
          <div className="split">
            <div>
              <h1 data-reveal="">What you need before you let</h1>
              <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
                A checklist of the legal essentials for a rental property in England, and a fixed price for each job
                that needs doing.
              </p>
            </div>
            <div className="pricebox" data-reveal="" style={{ '--d': 2 } as CSSProperties}>
              <span className="big" style={{ fontSize: 'clamp(1.75rem, 1.2rem + 2vw, 3rem)' }}>No management fee.</span>
              <p style={{ margin: 0 }}>
                You pay only for the services you book. Nothing is taken from your rent, and there is no management
                agreement.
              </p>
              <div className="btn-row">
                <Link href="/quote?audience=landlord" className="btn">Get a quote</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--tight" aria-labelledby="check-title">
        <div className="wrap">
          <h2 id="check-title" className="head" data-reveal="" style={{ marginBottom: 20 }}>
            The legal checklist
          </h2>
          <p className="review-note">
            General information for England, not legal advice. Rules differ in Wales, Scotland and Northern Ireland and
            can change, so check GOV.UK. (Owner: review before launch.)
          </p>
          <ul className="cats">
            {CHECKLIST.map((c) => {
              const s = c.service ? getService(c.service) : undefined
              return (
                <li key={c.t} data-reveal="">
                  <div>
                    <h3 style={{ fontSize: 'clamp(1.4rem, 1.1rem + 1vw, 2rem)' }}>{c.t}</h3>
                    <p className="blurb">{c.d}</p>
                  </div>
                  <div>
                    {s ? (
                      <p style={{ margin: 0 }}>
                        <Link href={servicePath(s)} className="textlink">
                          {s.name}
                        </Link>
                        <br />
                        <span className="pr" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem' }}>
                          {headlinePrice(s)}
                        </span>
                      </p>
                    ) : (
                      <p className="soft" style={{ margin: 0 }}>You can arrange this yourself.</p>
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
