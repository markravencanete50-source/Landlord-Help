import { Suspense } from 'react'
import { PageHero } from '@/components/PageHero'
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
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Get a quote' }]}
        eyebrow="No payment online"
        title="Get a quote or book a service"
        subtitle={`Tell us what you need and where. We reply to confirm the price and a date. Nothing is charged online.${CONTACT_PHONE ? ` Or call ${CONTACT_PHONE}.` : ''}`}
      />
      <section className="sec sec--light" aria-label="Quote request form">
        <div className="wrap">
          <Suspense fallback={<p>Loading the form...</p>}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
    </>
  )
}
