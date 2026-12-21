'use client'

import { useAudience } from '@/lib/audience'
import { CATEGORIES, servicesIn } from '@/lib/services'
import { Aud } from './Aud'

export function QuoteBox() {
  const audience = useAudience()
  return (
    <form className="qbox" action="/quote" method="get" aria-label="Start a quote">
      <input type="hidden" name="audience" value={audience} />
      <div className="qbox__grid">
        <div className="field">
          <label htmlFor="qb-service">Service</label>
          <select id="qb-service" name="services" className="input" defaultValue="">
            <option value="">Choose a service</option>
            {CATEGORIES.map((c) => (
              <optgroup key={c.id} label={c.title}>
                {servicesIn(c.id).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.short}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="qb-postcode">
            <Aud agent="First property postcode" landlord="Property postcode" />
          </label>
          <input
            id="qb-postcode"
            name="postcode"
            className="input"
            autoComplete="postal-code"
            placeholder="SW1A 1AA"
            maxLength={9}
          />
        </div>
        <button type="submit" className="btn">
          <Aud agent="Get a trade quote" landlord="Get a quote" />
        </button>
      </div>
    </form>
  )
}
