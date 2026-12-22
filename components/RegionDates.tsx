'use client'

import Link from 'next/link'
import { useState } from 'react'
import { showDay } from '@/lib/crm'
import { REGIONS } from '@/lib/property-check'

export function RegionDates() {
  const [name, setName] = useState('Yorkshire and the Humber')
  const r = REGIONS.find((x) => x.name === name) ?? REGIONS[0]
  return (
    <div className="region">
      <label htmlFor="region">Where is your rental?</label>
      <select id="region" value={name} onChange={(e) => setName(e.target.value)}>
        {REGIONS.map((x) => (
          <option key={x.name}>{x.name}</option>
        ))}
      </select>
      <p aria-live="polite">
        Register by <strong>{showDay(r.closes)}</strong>
        <span>Registration for {r.name} runs from {showDay(r.opens)}. You can register sooner.</span>
      </p>
      <Link href="/guides/register-your-rental-property" className="btn btn--sun">
        What you need to register
      </Link>
    </div>
  )
}
