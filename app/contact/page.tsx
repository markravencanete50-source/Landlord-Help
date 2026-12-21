import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactForm } from '@/components/ContactForm'
import { pageMeta } from '@/lib/seo'
import { CONTACT_PHONE } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Contact Landlord Help | Questions, Quotes and Trade Accounts | Landlord Help',
  description: 'Send Landlord Help a message. For prices and bookings use the quote form; for agents, request a trade account.',
  path: '/contact',
  absolute: true,
})

export default function ContactPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} />
          <h1 data-reveal="">Contact us</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            Send a message and we will reply. To book a service, use the quote form so we have the property details.
            {CONTACT_PHONE ? ` You can also call ${CONTACT_PHONE}.` : ''}
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label="Contact form">
        <div className="wrap">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
