import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { PricingTable } from '@/components/PricingTable'
import { CtaBand } from '@/components/ServiceCta'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Landlord Service Prices | Landlord and Trade Rates | Landlord Help',
  description:
    'Every landlord service in one price table: gas safety, EICR, EPC, inventories, referencing, marketing and more. Switch between landlord and letting agent trade prices.',
  path: '/pricing',
  absolute: true,
})

export default function PricingPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Pricing' }]} />
          <h1 data-reveal="">Every price in one place</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            Fixed prices for each service. Prices marked &ldquo;from&rdquo; depend on the property, and some services are
            quoted per case.
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Price table">
        <div className="wrap">
          <PricingTable />
          <p className="small soft" style={{ marginTop: 20, maxWidth: '70ch' }}>
            Prices include VAT where it applies. Trade prices are for letting agents with a trade account and use a
            placeholder discount until your account is agreed.{' '}
            <Link href="/trade-account">Open a trade account</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Priced. Now book it."
        text="Pick your services on the quote form. We confirm the exact price and a date, and you pay nothing online."
        primary={{ href: '/quote', label: 'Get a quote' }}
        secondary={{ href: '/trade-account', label: 'Open a trade account' }}
      />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
    </>
  )
}
