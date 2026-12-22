// How services and guides connect, and the questions people really ask about each service.
// Links come from each guide's serviceIds, so a new guide appears on its service pages by itself.
import { GUIDES } from './guides'
import type { Guide } from './guides'
import { formatGBP } from './pricing'
import { depthFor } from './service-depth'

import type { Faq, Service } from './services'

/** [what it is, what it costs, plain name used inside a sentence, plural?] */
const ASK: Record<string, [string, string, string, boolean?]> = {
  'inventory-handover': ['What is an inventory and handover?', 'How much does a rental inventory cost?', 'An inventory and handover'],
  'check-out': ['What is a check-out report?', 'How much does a check-out report cost?', 'A check-out report'],
  'check-comparison': ['What is a check-in and check-out comparison?', 'How much does a comparison report cost?', 'A comparison report'],
  'mid-tenancy-inspection': ['What is a mid-tenancy inspection?', 'How much does a mid-tenancy inspection cost?', 'A mid-tenancy inspection'],
  'virtual-inspection': ['What is a virtual property inspection?', 'How much does a virtual inspection cost?', 'A virtual inspection'],
  'portal-advertising': ['What is property portal advertising?', 'How much does it cost to advertise a rental property?', 'Portal advertising'],
  'photos-floorplans': ['What do you get with photos and a floor plan?', 'How much do property photos and a floor plan cost?', 'Photography with a floor plan'],
  'video-tour': ['What is a property video tour?', 'How much does a property video tour cost?', 'A video tour'],
  'accompanied-viewings': ['What are accompanied viewings?', 'How much do accompanied viewings cost?', 'Accompanied viewings', true],
  'referencing-service': ['What is tenant referencing?', 'How much does tenant referencing cost?', 'Tenant referencing'],
  'gas-safety': ['What is a gas safety certificate (CP12)?', 'How much does a landlord gas safety certificate cost?', 'A gas safety certificate'],
  epc: ['What is an EPC?', 'How much does an EPC cost?', 'An EPC'],
  eicr: ['What is an EICR?', 'How much does an EICR cost?', 'An EICR'],
  pat: ['What is PAT testing?', 'How much does PAT testing cost?', 'PAT testing'],
  'document-tenancy-checks': ['What is included in the tenancy agreement service?', 'How much does a tenancy agreement cost?', 'The tenancy agreement service'],
  'eviction-notice': ['What is the eviction notice service?', 'How much does it cost to serve an eviction notice?', 'Serving an eviction notice'],
  'legal-services': ['What legal help can a landlord get?', 'How much do landlord legal services cost?', 'Legal help'],
  'rent-guarantee': ['What is rent guarantee insurance?', 'How much does rent guarantee insurance cost?', 'Rent guarantee insurance'],
  'building-contents': ['What is landlord insurance?', 'How much does landlord insurance cost?', 'Landlord insurance'],
}

export function questionsFor(s: Service): { what: string; cost: string } {
  const [what, cost] = ASK[s.id]
  return { what, cost }
}

/** The price in one sentence that makes sense on its own, taken from the price table. */
export function costAnswer(s: Service): string {
  const [, , name, plural] = ASK[s.id]
  if (s.price === null) return `${name} ${plural ? 'are' : 'is'} priced for each case. Tell us about the property and we send you a price before any work starts.`
  const extras = s.pricing.filter((l) => l.mode === 'add' && l.amount !== undefined)
  const from = s.from || extras.length > 0
  const base = `${name} ${plural ? 'cost' : 'costs'} ${from ? 'from ' : ''}${formatGBP(s.price)}${s.unit ? ` ${s.unit}` : ''} with Landlord Help.`
  return extras.length ? `${base} Some properties cost more, for the reasons in the table.` : base
}

/** The "is it the law" question, answered from the page's own facts, unless the page already asks it. */
export function legalQuestion(s: Service, asked: Faq[]): Faq[] {
  const answer = depthFor(s.id)?.facts.find(([k]) => k === 'Legal requirement')?.[1] ?? ''
  if (!/^(Yes|No)\b/.test(answer) || asked.some((f) => /legal(ly)? requir|required by law|compulsory|mandatory|a legal/i.test(f.q))) return []
  const [, , name, plural] = ASK[s.id]
  const lower = /^(An?|The) /.test(name) ? name[0].toLowerCase() + name.slice(1) : name.startsWith('PAT') ? name : name[0].toLowerCase() + name.slice(1)
  return [{ q: `${plural ? 'Are' : 'Is'} ${lower} a legal requirement?`, a: `${answer}.` }]
}

export const guidesFor = (serviceId: string): Guide[] => GUIDES.filter((g) => g.serviceIds.includes(serviceId))

/** Guides for a whole group of services, the most relevant first. */
export function guidesForGroup(serviceIds: string[]): Guide[] {
  const score = (g: Guide) => g.serviceIds.filter((id) => serviceIds.includes(id)).length
  return GUIDES.filter((g) => score(g) > 0).sort((a, b) => score(b) - score(a))
}

/** Same topic or shared services first, then the rest, so every guide leads somewhere. */
export function nextGuides(guide: Guide): Guide[] {
  const score = (g: Guide) => (g.topic === guide.topic ? 2 : 0) + g.serviceIds.filter((id) => guide.serviceIds.includes(id)).length
  return GUIDES.filter((g) => g.slug !== guide.slug).sort((a, b) => score(b) - score(a)).slice(0, 3)
}

