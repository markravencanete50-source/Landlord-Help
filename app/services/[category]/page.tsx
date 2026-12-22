import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Aud } from '@/components/Aud'
import { AudienceSwitch } from '@/components/AudienceSwitch'
import { ServiceRow } from '@/components/ServiceRow'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, getCategory, servicesIn } from '@/lib/services'
import { formatGBP } from '@/lib/pricing'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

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
    title: `${c.title} | ${low !== null ? `From ${formatGBP(low)}` : 'Quotes'} | Landlord Help`,
    description: `${c.blurb} ${list.length} service${list.length === 1 ? '' : 's'}, each priced on its own, with trade pricing for letting agents.`,
    path: `/services/${c.id}`,
    absolute: true,
  })
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) notFound()
  const list = servicesIn(c.id)
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: c.short }]}
        title={c.title}
        subtitle={c.blurb}
      />
      <section className="sec sec--light sec--tight" aria-label={`${c.title} services`}>
        <div className="wrap">
          <div className="toggle-row">
            <AudienceSwitch variant="light" />
            <p className="pstatus">
              <Aud landlord="Landlord prices." agent="Trade prices for letting agents." /> Prices include VAT where it applies.
            </p>
          </div>
          <ul className="plist">
            {list.map((s) => (
              <ServiceRow key={s.id} service={s} level={2} />
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        title="Need more than one?"
        text="Select several services on one quote request, for one property or many."
        primary={{ href: '/quote', label: 'Get a quote' }}
        secondary={{ href: '/services', label: 'See all services' }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: c.short, path: `/services/${c.id}` },
        ])}
      />
    </>
  )
}
