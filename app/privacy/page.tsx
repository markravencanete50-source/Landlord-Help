import Link from 'next/link'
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
          <p className="updated">Last updated 23 December 2026</p>
          <h2>Who we are</h2>
          <p>
            {SITE_NAME} is a trading name of {COMPANY.name} (company number {COMPANY.number}), {COMPANY_ADDRESS}. We are the
            controller of the personal information you send through this website, and we are registered with the
            Information Commission (formerly the Information Commissioner&rsquo;s Office), number {COMPANY.ico}.
          </p>
          <p>
            For anything about your data, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>Details you enter in our forms: name, company, email, phone, property address and postcode, and notes.</li>
            <li>What you order, what you pay and the messages between us.</li>
            <li>Basic technical data your browser sends when it loads the site.</li>
          </ul>
          <p>
            You do not have to give us this information, but we cannot price or carry out a job without your contact details and
            the property details.
          </p>
          <h2>If someone else gave us your details</h2>
          <p>
            If you are a tenant, guarantor or applicant, a landlord or letting agent may give us your name, contact details and
            details of the tenancy, so that we can arrange a visit, prepare documents or carry out referencing. Referencing can also
            include your income, your address history and information from credit reference agencies, employers and previous
            landlords. We use it for that job, and you have all the rights below.
          </p>
          <h2>Why we use it</h2>
          <p>
            To reply to your request, give you a price, arrange the work, set up a trade account and keep records. Our
            lawful basis is taking steps at your request before entering into a contract, and our legitimate interest in
            running the business and protecting the site from misuse. Where we hold details about tenants and applicants, our
            lawful basis is our and the landlord&rsquo;s legitimate interest in letting the property safely and properly. We keep
            some records, such as invoices, because the law requires it.
          </p>
          <p>We do not make decisions about you by computer alone.</p>
          <p>
            We only send certificate reminders and offers for other services if you ticked the box to agree. You can stop
            them at any time by replying to a message or using the contact page. Our lawful basis for these is your consent.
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
          <h2>Information outside the UK</h2>
          <p>
            Our orders database is in London. Some of the companies that run our website, email and payments also work in other
            countries, including the United States. When they handle personal information there, we rely on UK adequacy regulations or
            on contract terms approved for the UK. Contact us if you want to know more about these protections.
          </p>
          <h2>How long we keep it</h2>
          <p>
            We keep records of jobs and payments for up to 6 years after the job, because tax rules and legal claims can go back that
            far. If you ask for a price and do not book, we keep your details only for as long as we need them to deal with your
            enquiry. We keep your marketing choice until you change it.
          </p>
          <h2>Your rights</h2>
          <p>You can ask us to:</p>
          <ul>
            <li>show you the information we hold about you</li>
            <li>correct it, delete it or limit how we use it</li>
            <li>stop using it where we rely on legitimate interest</li>
            <li>stop sending you marketing, which we will always do</li>
            <li>send information you gave us to you or to another company</li>
          </ul>
          <p>
            Where we rely on your consent, you can withdraw it at any time. Email us or use the contact page. It is free, and we
            normally answer within one month.
          </p>
          <h2>Complaints about your data</h2>
          <p>
            If you think we have not handled your information properly, you have the right to complain to us. Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use the <Link href="/contact">contact form</Link>. We
            confirm we have your complaint within 30 days, look into it without delay and tell you the result.
          </p>
          <p>
            You can also complain to the Information Commission at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>.
          </p>
          <h2>Cookies</h2>
          <p>
            This site remembers in your browser whether you are a landlord or a letting agent. If you go to the card payment page,
            it also keeps your order form until you finish or close the tab, so you do not have to type it again. We do not use
            advertising or tracking cookies.
          </p>
        </div>
      </section>
    </>
  )
}
