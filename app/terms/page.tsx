import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { pageMeta } from '@/lib/seo'
import { COMPANY, COMPANY_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, telHref } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Terms and Conditions | Landlord Help',
  description: 'The terms for booking a service with Landlord Help: prices, payment, access, cancelling, refunds and complaints.',
  path: '/terms',
  absolute: true,
})

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Terms' }]} title="Terms and conditions" />
      <section className="sec sec--tight">
        <div className="wrap prose">
          <p className="updated">Last updated 23 December 2026</p>
          <h2>The main points</h2>
          <ul>
            <li>Nothing is booked until we confirm the service, the price and the date with you.</li>
            <li>If the price has to change, you can say no and get a full refund of anything you have paid.</li>
            <li>You can cancel or move a visit free of charge up to 48 hours before it.</li>
            <li>Private customers also have a legal right to cancel within 14 days.</li>
            <li>If we cannot do a job you have paid for, we refund it.</li>
          </ul>

          <h2>1. Who we are</h2>
          <p>
            {SITE_NAME} is a trading name of {COMPANY.name}, registered in England and Wales, company number {COMPANY.number}.
            Our registered office is {COMPANY_ADDRESS}. In these terms, &ldquo;we&rdquo; means {COMPANY.name} and
            &ldquo;you&rdquo; means the person or business that orders the service.
          </p>
          <p>
            Email <Email /> or call <a href={telHref(CONTACT_PHONE)}>{CONTACT_PHONE}</a>, {COMPANY.hours}.
          </p>

          <h2>2. Requests and bookings</h2>
          <p>
            Sending a request, or paying by card, is an offer to buy the service. The contract starts when we confirm the
            service, the price and the date with you. If we cannot accept an order, we tell you and refund anything you have
            paid.
          </p>
          <p>
            If you are an agent, or you order for someone else, you confirm that you have their permission. You are
            responsible for paying us unless we agree otherwise in writing.
          </p>

          <h2>3. Prices</h2>
          <p>
            Prices are in pounds and include VAT where it applies. Prices marked &ldquo;from&rdquo; depend on the property,
            and some services are priced per case. The price we confirm with you is the price you pay.
          </p>
          <p>
            If the property is different from what you told us, for example it has more bedrooms or appliances, the price may
            change. We tell you before we start. If you do not agree, you can cancel for a full refund.
          </p>
          <p>
            Repairs and other work found during a check are not included. We only do extra work after you accept a price for
            it.
          </p>

          <h2>4. Payment</h2>
          <p>
            Where the order form offers it, you can pay by card on a secure page run by Stripe. We never see or store your card
            number. For other orders, we agree how and when you pay when we confirm the booking.
          </p>
          <p>
            Trade accounts are invoiced monthly, and each invoice shows the date it is due. If a business pays late, we may
            charge interest and costs under the Late Payment of Commercial Debts (Interest) Act 1998. We may pause new work
            until overdue invoices are paid.
          </p>

          <h2>5. What we need from you</h2>
          <ul>
            <li>Correct details about the property, the tenants and the work you need.</li>
            <li>Safe access on the agreed date, with gas, electricity and water switched on where the job needs them.</li>
            <li>
              Agreement with the tenant for the visit, if the home is occupied. Give them at least 24 hours&rsquo; written notice
              unless we have agreed to arrange it.
            </li>
            <li>Any permission you need from a freeholder, lender or licence holder.</li>
            <li>A warning about anything that could be dangerous, such as asbestos, damaged wiring or an aggressive dog.</li>
          </ul>
          <p>
            We will not force entry, and we may stop a job that is not safe. If you give us keys, we use them only for your
            job and return them afterwards.
          </p>

          <h2>6. Dates and timings</h2>
          <p>
            We aim to keep every appointment. Turnaround times on this website are targets, not guarantees. If we have to move
            a visit, we tell you as soon as we can and offer a new date. If the new date does not suit you, you can cancel for a
            full refund.
          </p>
          <p>
            Please order in good time. You remain responsible for having valid certificates and for giving copies to your
            tenants.
          </p>

          <h2 id="cancel">7. Cancelling and refunds</h2>
          <h3>Changing or cancelling a visit</h3>
          <p>
            Tell us at least 48 hours before the visit and there is no charge. If you cancel later than that, or we arrive and
            cannot get in or cannot work safely, we may charge the costs we cannot recover, such as the engineer&rsquo;s
            call-out. We will tell you how we worked it out, and it will never be more than the price of that service.
          </p>
          <h3>Your 14 day right to cancel</h3>
          <p>
            If you are a consumer, meaning you are ordering mainly for reasons outside a trade or business, you can cancel
            within 14 days of the day we confirm your booking. You do not have to give a reason.
          </p>
          <p>
            We only start within those 14 days if you ask us to. If you ask us to start and then cancel, you pay for the part we
            have already done. Once the service is complete, you can no longer cancel it.
          </p>
          <p>
            To cancel, send us a clear message before the 14 days end, by email to <Email />, by phone or by post. You can use
            this wording if you like:
          </p>
          <blockquote>
            To {COMPANY.name}, {COMPANY_ADDRESS}. I give notice that I cancel my contract for this service: [service and
            property address]. Ordered on: [date]. Name: [your name]. Address: [your address]. Date: [today&rsquo;s date].
          </blockquote>
          <h3>Services that start straight away</h3>
          <p>
            Referencing, adverts and tenancy documents often start as soon as you order. If you cancel after we have started, we
            take off the cost of the work already done and refund the rest.
          </p>
          <h3>If we cannot do the job</h3>
          <p>
            If we cannot carry out a service you have paid for, or no assessor is available on the date you chose for an EPC,
            you get a full refund.
          </p>
          <h3>How refunds are paid</h3>
          <p>
            We refund the card or account you paid with, within 14 days of agreeing the refund or of you cancelling under your
            14 day right.
          </p>

          <h2>8. Certificates, reports and results</h2>
          <p>
            A certificate or report describes what could be seen and tested on the day. It is not a guarantee of the
            property&rsquo;s future condition. If a property does not pass, the check has still been done and the price is still
            due.
          </p>
          <p>
            Referencing helps you decide, but the decision to let is yours and we cannot promise how a tenant will behave. We
            also cannot promise that an advert will find a tenant by a certain date.
          </p>
          <p>
            If you find a mistake in something we have sent you, tell us and we will correct our mistake free of charge.
          </p>

          <h2>9. Who does the work</h2>
          <p>
            Work is done by our own team or by qualified engineers, assessors and clerks we choose. We are responsible to you
            for the services you buy from us, including when someone else does the work for us.
          </p>
          <p>
            Insurance and legal support are provided by our partners under their own terms. We give you those terms before you
            commit.
          </p>

          <h2>10. If something goes wrong</h2>
          <p>
            We carry out our services with reasonable care and skill. If we do not, tell us and we will put it right by doing
            the work again or by refunding some or all of the price.
          </p>
          <p>
            We are responsible for loss that is a foreseeable result of us breaking these terms or not taking reasonable care.
            We are not responsible for loss caused by wrong information you gave us, by a visit we could not make because there
            was no access, or by events outside our control.
          </p>
          <p>If you order as a business, we are not responsible for loss of profit or for indirect loss.</p>
          <p>
            Nothing in these terms limits our liability for death or injury caused by negligence, for fraud, or for anything
            else the law does not let us limit. Your legal rights as a consumer are not affected.
          </p>

          <h2>11. Complaints</h2>
          <p>
            Email <Email /> or use the <a href={COMPANY.complaintsUrl}>House of Lettings complaints page</a>. We reply within 3
            working days, and send a full written answer within 15 working days after that. If you are not satisfied, you can
            ask for a review by a senior manager.
          </p>
          <p>
            We are a member of <a href="https://www.tpos.co.uk/">The Property Ombudsman</a>, membership {COMPANY.ombudsman}. You
            can take your complaint there free of charge after our final answer, or if 8 weeks have passed without one. You must
            do this within 12 months of our final answer.
          </p>

          <h2>12. This website</h2>
          <p>
            Guides and checklists are general information, not legal advice. Rules change, so check GOV.UK for the current
            position. The words, pictures and logos on this website belong to us or to the people who license them to us. Please
            do not copy them without permission.
          </p>

          <h2>13. Your information</h2>
          <p>
            Our <Link href="/privacy">privacy policy</Link> explains how we use personal information. If you give us details
            about a tenant or anyone else, please make sure they know.
          </p>

          <h2>14. Changes and the law</h2>
          <p>
            We may update these terms. The version on this page on the day you order is the one that applies to that order. If
            one part of these terms cannot be enforced, the rest still applies.
          </p>
          <p>
            These terms are governed by the law of England and Wales, and its courts deal with any dispute. If you are a
            consumer living in Scotland or Northern Ireland, you can also use your local courts.
          </p>
        </div>
      </section>
    </>
  )
}
