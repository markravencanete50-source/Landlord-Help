'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAudience } from '@/lib/audience'
import { discountPercent } from '@/lib/pricing'
import { CATEGORIES, servicesIn } from '@/lib/services'
import type { CategoryId, Service } from '@/lib/services'
import { AudienceSwitch } from './AudienceSwitch'
import { ServiceRow } from './ServiceRow'

const matches = (s: Service, categoryTitle: string, words: string[]) => {
  const text = `${s.name} ${s.short} ${s.tagline} ${s.whatItIs} ${categoryTitle}`.toLowerCase()
  return words.every((w) => text.includes(w))
}

/** Every service and price in one list, with a search box, category filter and landlord / trade switch. */
export function ServiceCatalogue() {
  const audience = useAudience()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const groups = CATEGORIES.filter((c) => category === 'all' || c.id === category)
    .map((c) => ({ c, list: servicesIn(c.id).filter((s) => matches(s, c.title, words)) }))
    .filter((g) => g.list.length > 0)
  const count = groups.reduce((n, g) => n + g.list.length, 0)
  const clear = () => {
    setQuery('')
    setCategory('all')
  }

  return (
    <section className="sec sec--light sec--tight" aria-label="Services and prices">
      <div className="wrap">
        <div className="ptools">
          <div className="field ptools__search">
            <label htmlFor="svc-search">Find a service</label>
            <input
              id="svc-search"
              type="search"
              className="input"
              placeholder="Try gas, deposit or photos"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
          <AudienceSwitch variant="light" />
        </div>
        <div className="pfilter" role="group" aria-label="Filter by type of service">
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>
              {c.short}
            </button>
          ))}
        </div>
        <p className="pstatus" aria-live="polite">
          {count} {count === 1 ? 'service' : 'services'}.{' '}
          {audience === 'agent'
            ? `Trade prices, ${discountPercent}% below the landlord price. Your rate is confirmed when your account is set up.`
            : 'Landlord prices.'}{' '}
          Prices include VAT where it applies.
        </p>

        {groups.map(({ c, list }) => (
          <div key={c.id} id={c.id} className="pgroup">
            <h2>
              <Link href={`/services/${c.id}`}>{c.title}</Link>
            </h2>
            <ul className="plist">
              {list.map((s) => (
                <ServiceRow key={s.id} service={s} />
              ))}
            </ul>
          </div>
        ))}

        {count === 0 && (
          <div className="pempty">
            <h2>No service matches that search</h2>
            <p>Try a shorter word, or tell us what you need and we will say whether we can help.</p>
            <div className="btn-row">
              <button type="button" className="btn" onClick={clear}>
                Show all services
              </button>
              <Link href="/contact" className="btn btn--outline">
                Ask us
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
