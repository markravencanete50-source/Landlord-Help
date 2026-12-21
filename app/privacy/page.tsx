import { Breadcrumbs } from '@/components/Breadcrumbs'
import { pageMeta } from '@/lib/seo'
import { SITE_NAME } from '@/lib/config'

export const metadata = pageMeta({
  title: 'Privacy Policy | Landlord Help',
  description: 'How Landlord Help collects and uses the details you send through its forms.',
  path: '/privacy',
  absolute: true,
})

export default function PrivacyPage() {
  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Privacy' }]} />
          <h1>Privacy policy</h1>
        </div>
      </section>
      <section className="sec sec--tight">
        <div className="wrap prose">
          <p className="review-note">
            PLACEHOLDER: plain-English draft for the owner and a legal adviser to review before launch. Add the legal
            entity name, address and a contact route for data requests.
          </p>
          <h2>Who we are</h2>
          <p>
            {SITE_NAME} is the controller of the personal information you send through this website. Services are
            delivered by the House of Lettings team on our behalf.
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
            running the business.
          </p>
          <h2>Who we share it with</h2>
          <p>
            The House of Lettings team and the engineers, assessors and clerks who carry out your job, and service
            providers that help us run the website and send email. We do not sell your data.
          </p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry details for as long as needed to deal with your request and for a reasonable period afterwards. (Owner: set exact periods.)</p>
          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete your data, object to how we use it, or complain to the Information
            Commissioner&rsquo;s Office. Use the contact page to make a request.
          </p>
          <h2>Cookies</h2>
          <p>
            This site stores one small preference in your browser (whether you view landlord or agent prices). It does
            not use advertising cookies. (Owner: update if analytics are added.)
          </p>
        </div>
      </section>
    </>
  )
}
