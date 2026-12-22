import { PageHero } from '@/components/PageHero'
import { CtaBand } from '@/components/ServiceCta'
import { pageMeta } from '@/lib/seo'
import { DELIVERED_BY } from '@/lib/config'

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
        eyebrow="About Landlord Help"
        title="Services you can price in a minute"
        subtitle="Landlord Help sells the jobs landlords and agents actually need, one at a time, at a price you can see before you ask."
        ctas={[
          { label: 'See all prices', href: '/services' },
          { label: 'Get a quote', href: '/quote', variant: 'ghost' },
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
              There are two audiences. Letting and estate agents can outsource jobs on a trade account with trade
              prices, monthly invoicing and bulk booking. Private landlords can book what they need with no management
              fee.
            </p>
            <h2>Who does the work</h2>
            <p>
              {DELIVERED_BY}. Gas safety checks are carried out by Gas Safe registered engineers and electrical reports
              by qualified electricians.
            </p>
            <h2>How booking works</h2>
            <p>
              You send a request. We confirm the price and the date with you. Nothing is paid online, and there is no
              obligation until you confirm.
            </p>
          </div>
        </div>
      </section>
      <CtaBand
        title="See the prices."
        text="Every service is priced on its own page and in one list."
        primary={{ href: '/services', label: 'See all prices' }}
        secondary={{ href: '/quote', label: 'Get a quote' }}
      />
    </>
  )
}
