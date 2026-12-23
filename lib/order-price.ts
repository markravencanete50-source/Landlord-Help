// Works out the total for an order. Used by the form and again by the server, so the amount shown is the amount charged.
// Every figure is read from the service's own price table in lib/services.ts, so a price is only ever changed there.
import { getService } from './services'

type Extra = { id: string; label: string; question: string; price: number; max: number }
type Rule = {
  /** Different versions of the service, the first one being the usual choice. */
  versions?: { id: string; label: string; price: number }[]
  /** Added for each bedroom beyond `after`. */
  bedrooms?: { after: number; price: number }
  /** max 1 = a tick box, more = a number. */
  extras?: Extra[]
}
/** Answers for one property, for example { 'gas-safety.appliance': 2 }. */
export type Options = Record<string, number>
export type PricedProperty = { postcode?: string; address?: string; bedrooms: string; options?: Options }
export type OrderLine = { service: string; name: string; detail: string; property: number; amount: number; from: boolean }

function cost(service: string, label: string): number {
  const amount = getService(service)?.pricing.find((l) => l.label === label)?.amount
  if (amount === undefined) throw new Error(`${service} has no price called "${label}"`)
  return amount
}

const RULES: Record<string, Rule> = {
  'inventory-handover': {
    versions: [
      { id: 'handover', label: 'Inventory and handover (check-in)', price: cost('inventory-handover', 'Inventory and handover (check-in)') },
      { id: 'inventory', label: 'Inventory only', price: cost('inventory-handover', 'Inventory only') },
    ],
    bedrooms: { after: 1, price: cost('inventory-handover', 'Each bedroom beyond the first') },
    extras: [
      { id: 'furnished', label: 'Furnished', question: 'The property is furnished', price: cost('inventory-handover', 'Furnished property'), max: 1 },
      { id: 'other-day', label: 'Handover on a different day', question: 'Do the handover on a different day', price: cost('inventory-handover', 'Handover booked on a different day'), max: 1 },
    ],
  },
  'check-out': { bedrooms: { after: 1, price: cost('check-out', 'Each bedroom beyond the first') } },
  'referencing-service': { extras: [{ id: 'applicants', label: 'Applicants', question: 'How many applicants?', price: cost('referencing-service', 'Per applicant referenced'), max: 10 }] },
  'gas-safety': {
    extras: [
      { id: 'appliance', label: 'Extra gas appliances', question: 'Gas appliances besides the boiler', price: cost('gas-safety', 'Each additional gas appliance'), max: 20 },
      { id: 'boiler', label: 'Boiler service', question: 'Add a full boiler service', price: cost('gas-safety', 'Add a full boiler service'), max: 1 },
    ],
  },
  epc: { bedrooms: { after: 6, price: cost('epc', 'Each bedroom beyond 6') } },
  eicr: {
    bedrooms: { after: 0, price: cost('eicr', 'Per bedroom, added to the base') },
    extras: [
      { id: 'circuit', label: 'Circuits beyond 8', question: 'Circuits beyond the first 8', price: cost('eicr', 'Each circuit beyond 8'), max: 30 },
      { id: 'board', label: 'Extra fuse boards', question: 'Fuse boards beyond the first', price: cost('eicr', 'Each additional fuse board beyond the first'), max: 6 },
    ],
  },
  pat: { extras: [{ id: 'appliance', label: 'Appliances beyond 10', question: 'Appliances beyond the first 10', price: cost('pat', 'Each appliance beyond 10'), max: 100 }] },
}
/**
 * Insurance is never sold through the card page. Arranging a policy is regulated by the FCA, and the exemption for
 * introducers (Regulated Activities Order, article 33B) only covers passing on information.
 */
export const cardAllowed = (services: string[]) => services.every((s) => getService(s)?.category !== 'insurance')
const APPLICANTS = 'referencing-service.applicants'

export const ruleFor = (service: string): Rule | undefined => RULES[service]
export const needsBedrooms = (services: string[]) => services.some((s) => RULES[s]?.bedrooms)

/** Keeps only known answers, as whole numbers inside their limits. */
export function cleanOptions(raw: unknown): Options {
  const given = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const out: Options = {}
  for (const [service, rule] of Object.entries(RULES)) {
    const limits: [string, number][] = [...(rule.extras ?? []).map((e): [string, number] => [e.id, e.max])]
    if (rule.versions) limits.push(['version', rule.versions.length - 1])
    for (const [id, max] of limits) {
      const n = Math.floor(Number(given[`${service}.${id}`]))
      if (n > 0) out[`${service}.${id}`] = Math.min(n, max)
    }
  }
  return out
}

function priceLine(id: string, p: PricedProperty, property: number): OrderLine | null {
  const s = getService(id)
  if (!s || s.price === null) return null
  const o = cleanOptions(p.options)
  const rule = RULES[id] ?? {}
  if (id === 'referencing-service') {
    const n = Math.max(1, o[APPLICANTS] ?? 1)
    return { service: id, name: s.name, detail: `${n} ${n === 1 ? 'applicant' : 'applicants'}`, property, amount: s.price * n, from: false }
  }
  const version = rule.versions?.[o[`${id}.version`] ?? 0]
  let amount = version?.price ?? s.price
  const detail = version ? [version.label] : []
  const beds = Number(p.bedrooms) || 0
  if (rule.bedrooms && beds > rule.bedrooms.after) {
    amount += (beds - rule.bedrooms.after) * rule.bedrooms.price
    detail.push(`${beds} ${beds === 1 ? 'bedroom' : 'bedrooms'}`)
  }
  for (const e of rule.extras ?? []) {
    const n = o[`${id}.${e.id}`] ?? 0
    // An inventory on its own has no handover to move.
    if (!n || (e.id === 'other-day' && version?.id === 'inventory')) continue
    amount += n * e.price
    detail.push(e.max === 1 ? e.label : `${e.label}: ${n}`)
  }
  return { service: id, name: s.name, detail: detail.join(', '), property, amount, from: Boolean(s.from) }
}

/** `onRequest` lists chosen services that have no set price, so the order cannot be paid for online. */
export function priceOrder(services: string[], properties: PricedProperty[]): { lines: OrderLine[]; total: number; from: boolean; onRequest: string[] } {
  const lines = properties.flatMap((p, i) => services.map((s) => priceLine(s, p, i)).filter((l): l is OrderLine => l !== null))
  return {
    lines,
    total: lines.reduce((sum, l) => sum + l.amount, 0),
    from: lines.some((l) => l.from),
    onRequest: services.filter((s) => getService(s)?.price === null),
  }
}
