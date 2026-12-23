import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { CtaBand } from '@/components/ServiceCta'
import { pageMeta } from '@/lib/seo'
import { COMPANY, COMPANY_ADDRESS, DELIVERED_BY, SITE_NAME } from '@/lib/config'

export const metadata = pageMeta({
  title: 'About Us | Landlord Services at Fixed Prices | Landlord Help',
  description:
    'Landlord Help sells landlord services one at a time at fixed prices, for letting agents and private landlords. Jobs are delivered by the House of Lettings team.',
  path: '/about',
  absolute: true,
})

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
        title="Services you can price in a minute"
        subtitle="Landlord Help sells the jobs landlords and agents actually need, one at a time, at a price you can see before you ask."
        ctas={[
          { label: 'See all prices', href: '/services' },
          { label: 'Request an estimate', href: '/quote', variant: 'ghost' },
        ]}
      />
      <section className="sec sec--tight">
        <div className="wrap">
          <div className="prose">
            <p>
              Most letting services are sold as management packages with a percentage of your rent. Plenty of landlords
              and agents only need a certificate, an inventory or a set of references. Landlord Help exists for that.
            </p>
            <p>
              There are two audiences. Letting and estate agents can outsource jobs on a trade account with monthly invoicing and bulk booking. Private landlords can book what they need with no management
              fee.
            </p>
            <h2>Who does the work</h2>
            <p>
              {DELIVERED_BY}. Gas safety checks are carried out by Gas Safe registered engineers and electrical reports
              by qualified electricians.
            </p>
            <h2>The company behind it</h2>
            <p>
              {SITE_NAME} is a trading name of {COMPANY.name}, a letting agent with offices in Manchester and Leeds. Company
              number {COMPANY.number}, registered office {COMPANY_ADDRESS}. We are a member of The Property Ombudsman and
              Client Money Protect.
            </p>
            <h2>How we check the legal information</h2>
            <p>
              Each service page and guide lists the official sources it was checked against, such as GOV.UK and the Health
              and Safety Executive, and guides show the date they were last checked. It is general information, not legal
              advice. <Link href="/guides">Read the guides</Link>.
            </p>
            <h2>How booking works</h2>
            <p>
              You choose the jobs and see the total before you order. We then confirm the date with you before any work
              starts. <Link href="/services">See every service and price</Link>, or read{' '}
              <Link href="/guides/cost-of-letting-a-property">what it costs to let a property</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand
        title="See the prices."
        text="Every service is priced on its own page and in one list."
        primary={{ href: '/services', label: 'See all prices' }}
        secondary={{ href: '/quote', label: 'Request an estimate' }}
      />
    </>
  )
}
