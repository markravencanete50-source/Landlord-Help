'use client'

import { useAudience } from '@/lib/audience'
import { formatGBP, priceFor } from '@/lib/pricing'
import type { Service } from '@/lib/services'

/** Just the figure (for example "£58.50") for the visitor's chosen audience. */
export function PriceFigure({ service }: { service: Service }) {
  const audience = useAudience()
  if (service.price === null) return <>Quote</>
  return <>{formatGBP(priceFor(service.price, audience))}</>
}
