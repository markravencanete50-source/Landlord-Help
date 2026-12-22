import { headlinePrice } from '@/lib/services'
import type { Service } from '@/lib/services'
import { Aud } from './Aud'

/** Headline price for the visitor's audience. Both are in the HTML and CSS shows one, so there is no flash. */
export function ServicePrice({ service }: { service: Service }) {
  if (service.price === null) return <>{headlinePrice(service)}</>
  return <Aud landlord={headlinePrice(service)} agent={headlinePrice(service, 'agent')} />
}
