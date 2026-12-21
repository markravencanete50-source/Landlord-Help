import { TRADE_DISCOUNT } from './config'

export type Audience = 'landlord' | 'agent'

/** One row in a service's pricing table. Either a number (amount) or free text. */
export type PriceLine = {
  label: string
  /** Landlord price in GBP. Omit for text-only rows such as "Quoted per case". */
  amount?: number
  /** 'from' = starting price, 'add' = surcharge shown as +£x, 'exact' = fixed price. */
  mode?: 'from' | 'add' | 'exact'
  /** Optional unit, for example "per applicant". */
  unit?: string
  /** Text shown when there is no amount. */
  text?: string
}

/** Trade price for a landlord price, using the TRADE_DISCOUNT placeholder. */
export function tradePrice(landlordPrice: number): number {
  return Math.round(landlordPrice * (1 - TRADE_DISCOUNT) * 100) / 100
}

export function priceFor(landlordPrice: number, audience: Audience): number {
  return audience === 'agent' ? tradePrice(landlordPrice) : landlordPrice
}

export function formatGBP(n: number): string {
  const whole = Math.abs(n - Math.round(n)) < 0.005
  return `£${n.toLocaleString('en-GB', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

/** Text for one pricing line at a given audience, for example "from £58.50" or "+£15". */
export function lineText(line: PriceLine, audience: Audience): string {
  if (line.amount === undefined) return line.text ?? 'On request'
  const v = formatGBP(priceFor(line.amount, audience))
  const unit = line.unit ? ` ${line.unit}` : ''
  if (line.mode === 'from') return `from ${v}${unit}`
  if (line.mode === 'add') return `+${v}${unit}`
  return `${v}${unit}`
}

export const discountPercent = Math.round(TRADE_DISCOUNT * 100)
