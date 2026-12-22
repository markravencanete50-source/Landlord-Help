'use client'

import Link from 'next/link'
import { useState } from 'react'
import { formatGBP } from '@/lib/pricing'
import { FACTS, NEEDS } from '@/lib/property-check'
import type { FactId } from '@/lib/property-check'
import { serviceImage } from '@/lib/service-images'
import { getService, headlinePrice, servicePath } from '@/lib/services'

/** Tick what the property has and see only the jobs it needs, with prices and a total to send as an estimate request. */
export function PropertyCheck() {
  const [facts, setFacts] = useState<FactId[]>(['gas', 'tenant'])
  const [skipped, setSkipped] = useState<string[]>([])
  const needed = NEEDS.filter((n) => n.when === null || facts.includes(n.when))
  const chosen = needed.filter((n) => !skipped.includes(n.service))
  const total = chosen.reduce((sum, n) => sum + (getService(n.service)?.price ?? 0), 0)
  const law = chosen.filter((n) => n.law).length

  return (
    <section className="check" aria-label="Property check">
      <div className="wrap">
        <div className="check__facts" role="group" aria-label="About the property">
          {FACTS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={facts.includes(f.id)}
              onClick={() => {
                setFacts((l) => (l.includes(f.id) ? l.filter((x) => x !== f.id) : [...l, f.id]))
                setSkipped([])
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="jobs" aria-label="Jobs for this property">
          {chosen.map((n) => {
            const s = getService(n.service)
            return (
              s && (
                <li key={n.service} className="job">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={serviceImage(s.id, s.category).card} alt="" width={960} height={640} />
                  <div className="job__text">
                    <Link href={servicePath(s)}>{s.short}</Link>
                    <strong>{headlinePrice(s)}</strong>
                    <span>{n.law ? 'Required by law in England' : 'Recommended'}</span>
                  </div>
                  <button type="button" onClick={() => setSkipped((l) => [...l, n.service])} aria-label={`I already have ${s.short}`}>
                    I already have this
                  </button>
                </li>
              )
            )
          })}
        </ul>

        <div className="check__sum">
          <p aria-live="polite">
            <strong>{chosen.length ? `From ${formatGBP(total)}` : 'Nothing needed'}</strong>
            <span>
              {chosen.length} {chosen.length === 1 ? 'job' : 'jobs'}
              {law > 0 ? `, ${law} required by law in England` : ''}
            </span>
          </p>
          <Link href={chosen.length ? `/quote?services=${chosen.map((n) => n.service).join(',')}` : '/services'} className="btn btn--sun">
            {chosen.length ? 'Request an estimate' : 'See all services'}
          </Link>
        </div>
      </div>
    </section>
  )
}
