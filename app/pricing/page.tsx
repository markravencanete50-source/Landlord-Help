import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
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
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Pricing' }]}
        eyebrow="Fixed prices"
        title="Every price in one place"
        subtitle="Fixed prices for each service. Prices marked &ldquo;from&rdquo; depend on the property, and some services are quoted per case."
        image="/images/Background_of_the_services.webp"
        imageAlt="An adviser going through paperwork with two clients"
        ctas={[
          { label: 'Get a quote', href: '/quote' },
          { label: 'Trade account', href: '/trade-account', variant: 'ghost' },
        ]}
        float={{ label: 'Choose your view', value: 'Landlord or trade', sub: 'Switch above the table' }}
      />
      <section className="sec sec--light" aria-label="Price table">
        <div className="wrap">
          <PricingTable />
          <p className="small soft" style={{ marginTop: 20, maxWidth: '70ch' }}>
            Prices include VAT where it applies. Trade prices are for letting agents with a trade account and are
            confirmed when your account is set up.{' '}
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
