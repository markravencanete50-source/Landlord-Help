import { CATEGORIES, SERVICES } from './services'
import type { Service } from './services'

/** Everyday words people type that do not appear in the service name. */
const ALSO: Record<string, string> = {
  'gas-safety': 'boiler cp12 heating gas certificate engineer cooker hob',
  eicr: 'electric electrical electrics electrician wiring fuse board electricity certificate',
  epc: 'energy rating efficiency certificate',
  pat: 'appliance kettle plug electrical electric',
  'inventory-handover': 'check in checkin move in moving in inventory clerk keys',
  'check-out': 'checkout move out moving out leaving deposit damage cleaning',
  'check-comparison': 'deposit dispute evidence deduction',
  'mid-tenancy-inspection': 'visit property check inspect',
  'virtual-inspection': 'remote online inspect photos',
  'portal-advertising': 'advertise advert zoopla onthemarket rightmove find tenant listing let',
  'photos-floorplans': 'photographer pictures photo floorplan',
  'video-tour': 'film walkthrough',
  'accompanied-viewings': 'show tenants round viewing',
  'referencing-service': 'reference credit check tenant check guarantor affordability',
  'document-tenancy-checks': 'contract tenancy agreement ast paperwork lease',
  'eviction-notice': 'evict section 8 section 21 notice possession arrears',
  'legal-services': 'solicitor court lawyer dispute arrears',
  'rent-guarantee': 'insurance unpaid rent arrears protection',
  'building-contents': 'insurance landlord building contents',
}

/** Finds services by name first, then by everyday words. Every word typed has to match. */
export function searchServices(query: string): Service[] {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  if (!words.length) return []
  return SERVICES.map((s) => {
    const name = `${s.name} ${s.short}`.toLowerCase()
    const rest = `${ALSO[s.id] ?? ''} ${s.tagline} ${CATEGORIES.find((c) => c.id === s.category)?.title ?? ''}`.toLowerCase()
    let score = 0
    for (const w of words) {
      if (new RegExp(`\\b${w}`).test(name)) score += 3
      else if (new RegExp(`\\b${w}`).test(ALSO[s.id] ?? '')) score += 2
      else if (rest.includes(w)) score += 1
      else return { s, score: 0 }
    }
    return { s, score }
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.s)
}
