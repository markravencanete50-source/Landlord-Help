import { PageHero } from '@/components/PageHero'
import { ContactForm } from '@/components/ContactForm'
import { pageMeta } from '@/lib/seo'
import { CONTACT_PHONE } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Contact Landlord Help | Questions, Estimates and Trade Accounts | Landlord Help',
  description: 'Send Landlord Help a message. For prices and bookings use the estimate form; for agents, request a trade account.',
  path: '/contact',
  absolute: true,
})

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
        title="Contact us"
        subtitle={`Send a message and we will reply. To book a service, use the estimate form so we have the property details.${CONTACT_PHONE ? ` You can also call ${CONTACT_PHONE}.` : ''}`}
      />
      <section className="sec sec--light" aria-label="Contact form">
        <div className="wrap">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
