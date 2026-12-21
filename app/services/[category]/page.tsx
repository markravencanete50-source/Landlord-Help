import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/PageHero'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, getCategory, headlinePrice, servicePath, servicesIn } from '@/lib/services'
import { formatGBP, tradePrice } from '@/lib/pricing'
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
        eyebrow="Pay as you go"
        title={c.title}
        subtitle={c.blurb}
        ctas={[
          { label: 'Get a quote', href: `/quote` },
          { label: 'See all prices', href: '/pricing', variant: 'ghost' },
        ]}
      />
      <section className="as-section" aria-label={`${c.title} services`}>
        <div className="as-section-in">
          <ul className="as-list">
            {list.map((s) => (
              <li key={s.id} className="as-card" data-reveal="">
                <div className="as-card__head" style={{ cursor: 'default', flexWrap: 'wrap' }}>
                  <div className="as-card__main">
                    <h2 className="as-card__name">
                      <Link href={servicePath(s)}>{s.name}</Link>
                    </h2>
                    <div className="as-card__tag">{s.tagline}</div>
                  </div>
                  <div className="as-card__price">
                    <div className="as-card__fig">{headlinePrice(s)}</div>
                    {s.price !== null && (
                      <div className="as-card__unit">
                        Trade price {s.from ? 'from ' : ''}
                        {formatGBP(tradePrice(s.price))}
                        {s.unit ? ` ${s.unit}` : ''}
                      </div>
                    )}
                  </div>
                </div>
                <div className="as-order" style={{ paddingTop: 0 }}>
                  <Link href={servicePath(s)} className="btn btn--dark">
                    See details
                  </Link>
                  <Link href={`/quote?services=${s.id}`} className="btn btn--outline">
                    {s.price === null ? 'Get a quote' : 'Book'}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand
        title="Need more than one?"
        text="Select several services on one quote request, for one property or many."
        primary={{ href: '/quote', label: 'Get a quote' }}
        secondary={{ href: '/pricing', label: 'See all prices' }}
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
