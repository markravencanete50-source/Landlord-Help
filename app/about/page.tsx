import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CtaBand } from '@/components/ServiceCta'
import { pageMeta } from '@/lib/seo'
import { DELIVERED_BY } from '@/lib/config'

export const metadata = pageMeta({
  title: 'About Landlord Help | Landlord Services at Fixed Prices | Landlord Help',
  description:
    'Landlord Help sells landlord services one at a time at fixed prices, for letting agents and private landlords. Jobs are delivered by the House of Lettings team.',
  path: '/about',
  absolute: true,
})

export default function AboutPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About' }]} />
          <h1 data-reveal="">Services you can price in a minute</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            Landlord Help sells the jobs landlords and agents actually need, one at a time, at a price you can see before
            you ask.
          </p>
        </div>
      </section>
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
        text="Every service is priced on its own page and in one table."
        primary={{ href: '/pricing', label: 'See all prices' }}
        secondary={{ href: '/quote', label: 'Get a quote' }}
      />
    </>
  )
}
