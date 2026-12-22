'use client'

import Link from 'next/link'
import { useState } from 'react'
import { formatGBP } from '@/lib/pricing'
import { FACTS, NEEDS } from '@/lib/property-check'
import type { FactId } from '@/lib/property-check'
import { serviceImage } from '@/lib/service-images'
import { getService } from '@/lib/services'

/** Say what the property has: the jobs it needs come up in full colour, with real prices and a total to send for a quote. */
export function PropertyCheck() {
  const [facts, setFacts] = useState<FactId[]>(['gas', 'tenant'])
  const [skipped, setSkipped] = useState<string[]>([])
  const isNeeded = (when: FactId | null) => when === null || facts.includes(when)
  const chosen = NEEDS.filter((n) => isNeeded(n.when) && !skipped.includes(n.service))
  const total = chosen.reduce((sum, n) => sum + (getService(n.service)?.price ?? 0), 0)
  const law = chosen.filter((n) => n.law).length
  const flip = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  return (
    <section className="check" id="check" aria-labelledby="check-title">
      <div className="check__say">
        <h2 id="check-title">What does your rental need?</h2>
        <p>Tick what is true. The jobs it needs come up in colour, with the price of each.</p>
        <div className="check__facts" role="group" aria-label="About the property">
          {FACTS.map((f) => (
            <button key={f.id} type="button" aria-pressed={facts.includes(f.id)} onClick={() => setFacts((l) => flip(l, f.id))}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="jobs" aria-label="Jobs for this property">
        {NEEDS.map((n) => {
          const s = getService(n.service)
          if (!s) return null
          const needed = isNeeded(n.when)
          const on = needed && !skipped.includes(n.service)
          return (
            <li key={n.service} className={`job${on ? ' is-on' : ''}${needed ? '' : ' is-spare'}`}>
              <button type="button" aria-pressed={on} disabled={!needed} onClick={() => setSkipped((l) => flip(l, n.service))}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={serviceImage(s.id, s.category).src} alt="" width={480} height={600} />
                <span className="job__text">
                  <span>{n.label}</span>
                  <strong>{s.price === null ? 'Quote' : formatGBP(s.price)}</strong>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="check__sum">
        <p aria-live="polite">
          <strong>{chosen.length ? `From ${formatGBP(total)}` : 'Nothing picked'}</strong>
          <span>
            {chosen.length} {chosen.length === 1 ? 'job' : 'jobs'}
            {law > 0 ? `, ${law} required by law in England` : ''}. Tap a job you already have to remove it.
          </span>
        </p>
        <Link href={chosen.length ? `/quote?services=${chosen.map((n) => n.service).join(',')}` : '/services'} className="btn btn--sun">
          {chosen.length ? 'Get this quoted' : 'See all services'}
        </Link>
      </div>
    </section>
  )
}
