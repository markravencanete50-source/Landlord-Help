import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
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
      <section className="pagehead">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: c.short }]} />
          <h1 data-reveal="">{c.title}</h1>
          <p className="lead" data-reveal="" style={{ '--d': 1 } as CSSProperties}>
            {c.blurb}
          </p>
        </div>
      </section>
      <section className="sec sec--tight" aria-label={`${c.title} services`}>
        <div className="wrap">
          <ul className="cats">
            {list.map((s) => (
              <li key={s.id} data-reveal="">
                <div>
                  <h2 className="head" style={{ fontSize: 'clamp(1.75rem, 1.2rem + 1.6vw, 2.75rem)' }}>
                    <Link href={servicePath(s)}>{s.name}</Link>
                  </h2>
                  <p className="blurb">{s.tagline}</p>
                </div>
                <div>
                  <p className="head" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.6vw, 3.5rem)', margin: 0 }}>
                    {headlinePrice(s)}
                  </p>
                  {s.price !== null && (
                    <p className="soft" style={{ margin: '6px 0 16px' }}>
                      Trade price {s.from ? 'from ' : ''}
                      {formatGBP(tradePrice(s.price))}
                      {s.unit ? ` ${s.unit}` : ''}
                    </p>
                  )}
                  <div className="btn-row">
                    <Link href={servicePath(s)} className="btn btn--dark">
                      See details
                    </Link>
                    <Link href={`/quote?services=${s.id}`} className="btn btn--ghost">
                      {s.price === null ? 'Get a quote' : 'Book'}
                    </Link>
                  </div>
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
