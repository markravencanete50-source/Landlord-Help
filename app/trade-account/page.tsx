import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { TradeForm } from '@/components/TradeForm'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Trade Account for Letting Agents | Trade Pricing | Landlord Help',
  description:
    'Request a trade account for your letting or estate agency: trade pricing on every service, monthly invoicing and bulk booking across properties.',
  path: '/trade-account',
  absolute: true,
})

export default function TradeAccountPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'For agents', href: '/for-agents' }, { name: 'Trade account' }]} />
          <h1 data-reveal="">Open a trade account</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            For letting and estate agents. Tell us about your agency and the jobs you want to outsource. We will be in
            touch to set up your account and confirm your trade prices.
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Trade account request form">
        <div className="wrap">
          <TradeForm />
        </div>
      </section>
    </>
  )
}
