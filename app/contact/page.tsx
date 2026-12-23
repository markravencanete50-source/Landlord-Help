import { PageHero } from '@/components/PageHero'
import { ContactForm } from '@/components/ContactForm'
import { pageMeta } from '@/lib/seo'
import { COMPANY, COMPANY_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, LEEDS_OFFICE, telHref } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Contact Landlord Help',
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
        <div className="wrap with-aside">
          <ContactForm />
          <aside className="prose" aria-label="Contact details">
            <h2 className="aside-h">Call or email</h2>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <br />
              {COMPANY.hours}
            </p>
            <h2 className="aside-h">Manchester</h2>
            <p>
              <a href={telHref(CONTACT_PHONE)}>{CONTACT_PHONE}</a>
              <br />
              {COMPANY_ADDRESS}
            </p>
            <h2 className="aside-h">Leeds</h2>
            <p>
              <a href={telHref(LEEDS_OFFICE.phone)}>{LEEDS_OFFICE.phone}</a>
              <br />
              {LEEDS_OFFICE.address}
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
