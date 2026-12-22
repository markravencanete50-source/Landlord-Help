import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CATEGORY_DEPTH } from '@/lib/service-depth'
import { JsonLd } from '@/components/JsonLd'
import { GuideLinks } from '@/components/GuideLinks'
import { ServiceRow } from '@/components/ServiceRow'
import { PageHero } from '@/components/PageHero'
import { CATEGORY_IMAGE } from '@/lib/category-images'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, getCategory, getService, servicePath, servicesIn } from '@/lib/services'
import { formatGBP } from '@/lib/pricing'
import { listLd, pageMeta } from '@/lib/seo'
import { guidesForGroup } from '@/lib/topics'

type Params = { category: string }

export function generateStaticParams(): Params[] {
  return CATEGORIES.map((c) => ({ category: c.id }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params
  const c = getCategory(category)
  if (!c) return {}
  const list = servicesIn(c.id)
  const prices = list.map((s) => s.price).filter((p): p is number => p !== null)
  const low = prices.length ? Math.min(...prices) : null
  return pageMeta({
    title: `${c.title} | ${low !== null ? `From ${formatGBP(low)}` : 'Estimates'} | Landlord Help`,
    description: `${list.map((s) => s.short).join(', ')}. ${list.length > 4 ? 'Each priced on its own.' : 'Priced one at a time, with no management contract, for landlords and letting agents.'}`,
    path: `/services/${c.id}`,
    image: `/og/${c.id}.jpg`,
    absolute: true,
  })
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) notFound()
  const list = servicesIn(c.id)
  const depth = CATEGORY_DEPTH[c.id]
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: c.short }]}
        title={c.title}
        subtitle={c.blurb}
        image={CATEGORY_IMAGE[c.id]}
      />
      <section className="sec sec--light sec--tight" aria-label={`${c.title} services`}>
        <div className="wrap">
          <div className="cat-intro">
            <div>
              {depth.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <h2>Which one do you need?</h2>
              <dl>
                {depth.choose.map((row) => (
                  <div key={row.need}>
                    <dt>{row.need}</dt>
                    <dd>
                      {row.ids.map((id) => {
                        const s = getService(id)
                        return (
                          s && (
                            <Link key={id} href={servicePath(s)}>
                              {s.short}
                            </Link>
                          )
                        )
                      })}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="pstatus pstatus--top">Prices include VAT where it applies.</p>
          <ul className="plist">
            {list.map((s) => (
              <ServiceRow key={s.id} service={s} level={2} />
            ))}
          </ul>
          <GuideLinks guides={guidesForGroup(list.map((s) => s.id)).slice(0, 4)} title="Guides that explain the rules" id="cat-guides" />
        </div>
      </section>
      <CtaBand
        title="Need more than one?"
        text="Select several services on one estimate request, for one property or many."
        primary={{ href: '/quote', label: 'Request an estimate' }}
        secondary={{ href: '/services', label: 'See all services' }}
      />
      <JsonLd data={listLd(c.title, list.map((s) => ({ name: s.name, path: servicePath(s) })))} />
    </>
  )
}
