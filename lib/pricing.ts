export type Audience = 'landlord' | 'agent'

/** One row in a service's pricing table. Either a number (amount) or free text. */
export type PriceLine = {
  label: string
  /** Price in GBP. Omit for text-only rows such as "Quoted per case". */
  amount?: number
  /** 'from' = starting price, 'add' = surcharge shown as +£x, 'exact' = fixed price. */
  mode?: 'from' | 'add' | 'exact'
  /** Optional unit, for example "per applicant". */
  unit?: string
  /** Text shown when there is no amount. */
  text?: string
}

export function formatGBP(n: number): string {
  const whole = Math.abs(n - Math.round(n)) < 0.005
  return `£${n.toLocaleString('en-GB', {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}

/** Text for one pricing line for example "from £70" or "+£15". */
export function lineText(line: PriceLine): string {
  if (line.amount === undefined) return line.text ?? 'On request'
  const v = formatGBP(line.amount)
  const unit = line.unit ? ` ${line.unit}` : ''
  if (line.mode === 'from') return `from ${v}${unit}`
  if (line.mode === 'add') return `+${v}${unit}`
  return `${v}${unit}`
}
