import { Suspense } from 'react'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { QuoteForm } from '@/components/QuoteForm'
import { pageMeta } from '@/lib/seo'
import { CONTACT_PHONE } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Get a Quote or Book a Landlord Service | Fixed Prices | Landlord Help',
  description:
    'Request a quote or booking for gas safety, EICR, EPC, inventories, referencing and more. We confirm the price and date. Nothing is charged online.',
  path: '/quote',
  absolute: true,
})

export default function QuotePage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Get a quote' }]} />
          <h1 data-reveal="">Get a quote or book a service</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            Tell us what you need and where. We reply to confirm the price and a date. Nothing is charged online.
            {CONTACT_PHONE ? ` Or call ${CONTACT_PHONE}.` : ''}
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Quote request form">
        <div className="wrap">
          <Suspense fallback={<p>Loading the form...</p>}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
    </>
  )
}
