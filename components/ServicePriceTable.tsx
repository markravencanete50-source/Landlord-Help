import { lineText, discountPercent } from '@/lib/pricing'
import type { PriceLine } from '@/lib/pricing'

export function ServicePriceTable({ lines }: { lines: PriceLine[] }) {
  const hasNumbers = lines.some((l) => l.amount !== undefined)
  return (
    <div className="tablewrap">
      <table className="rates">
        <caption className="sr-only">Pricing for this service</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col" className="num">
              Landlord price
            </th>
            {hasNumbers && (
              <th scope="col" className="num">
                Trade price
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => (
            <tr key={l.label}>
              <td>{l.label}</td>
              <td className="num">{lineText(l, 'landlord')}</td>
              {hasNumbers && <td className="num col-trade">{l.amount !== undefined ? lineText(l, 'agent') : '-'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {hasNumbers && (
        <p className="small soft" style={{ marginTop: 12 }}>
          Trade price is for letting agents with a trade account ({discountPercent}% off the landlord price, placeholder
          rate).
        </p>
      )}
    </div>
  )
}
