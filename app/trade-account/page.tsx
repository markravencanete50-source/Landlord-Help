import { PageHero } from '@/components/PageHero'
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
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'For agents', href: '/for-agents' }, { name: 'Trade account' }]}
        eyebrow="For letting and estate agents"
        title="Open a trade account"
        subtitle="Tell us about your agency and the jobs you want to outsource. We will be in touch to set up your account and confirm your trade prices."
      />
      <section className="sec sec--light" aria-label="Trade account request form">
        <div className="wrap">
          <TradeForm />
        </div>
      </section>
    </>
  )
}
