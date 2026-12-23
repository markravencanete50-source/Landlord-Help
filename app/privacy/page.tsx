import { PageHero } from '@/components/PageHero'
import { pageMeta } from '@/lib/seo'
import { COMPANY, COMPANY_ADDRESS, CONTACT_EMAIL, SITE_NAME } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Privacy Policy | Landlord Help',
  description: 'How Landlord Help collects and uses the details you send through its forms.',
  path: '/privacy',
  absolute: true,
})

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Privacy' }]} title="Privacy policy" />
      <section className="sec sec--tight">
        <div className="wrap prose">
          <h2>Who we are</h2>
          <p>
            {SITE_NAME} is a trading name of {COMPANY.name} (company number {COMPANY.number}), {COMPANY_ADDRESS}. We are the
            controller of the personal information you send through this website, and we are registered with the
            Information Commissioner&rsquo;s Office, number {COMPANY.ico}.
          </p>
          <p>
            For anything about your data, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>Details you enter in our forms: name, company, email, phone, property address and postcode, and notes.</li>
            <li>Basic technical data your browser sends when it loads the site.</li>
          </ul>
          <h2>Why we use it</h2>
          <p>
            To reply to your request, give you a price, arrange the work, set up a trade account and keep records. Our
            lawful basis is taking steps at your request before entering into a contract, and our legitimate interest in
            running the business and protecting the site from misuse.
          </p>
          <p>
            We only send certificate reminders and offers for other services if you ticked the box to agree. You can stop
            them at any time by replying to a message or using the contact page.
          </p>
          <h2>Who we share it with</h2>
          <p>
            Our own team and the engineers, assessors and clerks who carry out your job, and service
            providers that help us run the website, store enquiries and send email. We do not sell your data.
          </p>
          <p>
            If you pay by card, Stripe takes the payment and receives your email address, the property postcode and what you
            ordered. Your card number goes to Stripe only. We keep a record of the amount and whether it was paid.
          </p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry details for as long as needed to deal with your request and for a reasonable period afterwards.</p>
          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete your data, object to how we use it, or complain to the Information
            Commissioner&rsquo;s Office. Email us or use the contact page to make a request.
          </p>
          <h2>Cookies</h2>
          <p>
            This site stores one small preference in your browser (whether you are a landlord or a letting agent). It does
            not use advertising cookies.
          </p>
        </div>
      </section>
    </>
  )
}
