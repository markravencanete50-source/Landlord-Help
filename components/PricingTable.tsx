'use client'

import Link from 'next/link'
import { AudienceSwitch } from './AudienceSwitch'
import { useAudience } from '@/lib/audience'
import { discountPercent } from '@/lib/pricing'
import { CATEGORIES, headlinePrice, servicePath, servicesIn } from '@/lib/services'

export function PricingTable() {
  const audience = useAudience()
  return (
    <div>
      <div className="toggle-row">
        <AudienceSwitch variant="light" />
        <p className="small soft" style={{ margin: 0 }} aria-live="polite">
          {audience === 'agent'
            ? `Trade prices shown, ${discountPercent}% below the landlord price. Your rate is confirmed when your trade account is set up.`
            : 'Landlord prices shown. Letting agents can switch to trade prices.'}
        </p>
      </div>
      <div className={`tablewrap rates--${audience}`}>
        <table className="rates">
          <caption className="sr-only">
            {audience === 'agent' ? 'Trade prices' : 'Landlord prices'} for every service
          </caption>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col" className="num">
                {audience === 'agent' ? 'Trade price' : 'Landlord price'}
              </th>
              <th scope="col" className="num hide-sm">
                Book
              </th>
            </tr>
          </thead>
          {CATEGORIES.map((c) => (
            <tbody key={c.id}>
              <tr className="group">
                <th scope="colgroup" colSpan={3}>
                  {c.title}
                </th>
              </tr>
              {servicesIn(c.id).map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link href={servicePath(s)}>{s.name}</Link>
                  </td>
                  <td className="num">{headlinePrice(s, audience)}</td>
                  <td className="num hide-sm">
                    <Link href={`/quote?services=${s.id}&audience=${audience}`}>{s.price === null ? 'Quote' : 'Book'}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  )
}
