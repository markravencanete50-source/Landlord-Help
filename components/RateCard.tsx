'use client'

import Link from 'next/link'
import { useAudience } from '@/lib/audience'
import { discountPercent } from '@/lib/pricing'
import { getService, headlinePrice, servicePath } from '@/lib/services'

const IDS = [
  'gas-safety',
  'epc',
  'eicr',
  'inventory-handover',
  'check-out',
  'referencing-service',
  'portal-advertising',
  'photos-floorplans',
]

export function RateCard() {
  const audience = useAudience()
  const rows = IDS.map((id) => getService(id)).filter((s): s is NonNullable<typeof s> => Boolean(s))
  return (
    <div className="ratecard" data-reveal="" style={{ '--d': 2 } as React.CSSProperties}>
      <h2>{audience === 'agent' ? 'Trade price list' : 'Price list'}</h2>
      <ul>
        {rows.map((s) => (
          <li key={s.id}>
            <Link href={servicePath(s)}>{s.short}</Link>
            <span className="price">{headlinePrice(s, audience)}</span>
          </li>
        ))}
      </ul>
      <p className="ratecard__note">
        {audience === 'agent'
          ? `Trade prices show ${discountPercent}% off the landlord price. Placeholder rate, confirmed when your trade account is set up.`
          : `Landlord prices. Letting agents on a trade account pay ${discountPercent}% less.`}{' '}
        <Link href="/pricing">See every price</Link>
      </p>
    </div>
  )
}
