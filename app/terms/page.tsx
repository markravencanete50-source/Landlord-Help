import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'
import { SITE_NAME } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Terms of Service | Landlord Help',
  description: 'The terms that apply when you request or book a service from Landlord Help.',
  path: '/terms',
  absolute: true,
})

export default function TermsPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Terms' }]} />
          <h1>Terms of service</h1>
        </div>
      </section>
      <section className="sec sec--tight">
        <div className="wrap prose">
          <p className="review-note">
            PLACEHOLDER: plain-English draft for the owner and a legal adviser to review before launch. Add the legal
            entity name, registered address and company number.
          </p>
          <h2>Requests and bookings</h2>
          <p>
            Submitting a quote request or booking form is a request, not a contract. A booking is made when {SITE_NAME}{' '}
            confirms the service, the price and the date with you.
          </p>
          <h2>Prices</h2>
          <p>
            Prices shown on the website are guides. Prices marked &ldquo;from&rdquo; depend on the property, and some
            services are quoted per case. The price we confirm with you is the price that applies. Trade prices apply to
            letting agents with an agreed trade account.
          </p>
          <h2>Payment</h2>
          <p>No payment is taken on this website. Payment terms are agreed when a booking is confirmed. (Owner: set payment and cancellation terms.)</p>
          <h2>Access and cancellations</h2>
          <p>You must provide safe access to the property on the agreed date. (Owner: set notice periods and any charges for missed visits.)</p>
          <h2>Our services</h2>
          <p>
            Services are delivered by the House of Lettings team and qualified third parties. Where a service is
            insurance or legal support, it is provided by our partners and is subject to their terms.
          </p>
          <h2>Information on this site</h2>
          <p>
            Guides and checklists are general information, not legal advice. Rules change, so check GOV.UK for the
            current position.
          </p>
          <h2>Liability</h2>
          <p>Nothing in these terms limits liability that cannot be limited by law. (Owner: legal review needed.)</p>
        </div>
      </section>
    </>
  )
}
