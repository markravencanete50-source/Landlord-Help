import { PageHero } from '@/components/PageHero'
import { PropertyCheck } from '@/components/PropertyCheck'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import { FACTS, NEEDS } from '@/lib/property-check'
import { getService, headlinePrice, servicePath } from '@/lib/services'
import './check.css'

export const metadata = pageMeta({
  title: 'What Does My Rental Need? Property Checker | Landlord Help',
  description:
    'Tick what is true about your rental and see the certificates and paperwork it needs, which are the law in England and what each one costs.',
  path: '/what-you-need',
  absolute: true,
})

export default function WhatYouNeedPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'What you need' }]}
        title="What does your rental need?"
        subtitle="Tick what is true about the property. You will see each job it needs, with the price."
      />
      <PropertyCheck />
      <section className="sec sec--light sec--tight" aria-labelledby="need-title">
        <div className="wrap">
          <h2 id="need-title" className="sec-title sec-title--sm">
            What a rental property in England needs
          </h2>
          <div className="gtable">
            <table>
              <thead>
                <tr>
                  <th scope="col">Job</th>
                  <th scope="col">When</th>
                  <th scope="col">By law?</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {NEEDS.map((n) => {
                  const s = getService(n.service)
                  return (
                    s && (
                      <tr key={n.service}>
                        <th scope="row">
                          <Link href={servicePath(s)} className="textlink">
                            {s.short}
                          </Link>
                        </th>
                        <td>{FACTS.find((f) => f.id === n.when)?.when ?? 'Every rental'}</td>
                        <td>{n.law ? 'Yes' : 'No'}</td>
                        <td>{headlinePrice(s)}</td>
                      </tr>
                    )
                  )
                })}
              </tbody>
            </table>
          </div>
          <p>
            You can write your own tenancy agreement, but new tenants in England must be given certain written details before they agree to
            the tenancy. The <Link href="/for-landlords" className="textlink">full legal checklist</Link> also covers deposits, alarms and right to rent. For totals by size of
            property, see <Link href="/guides/cost-of-letting-a-property" className="textlink">what it costs to let a property</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
