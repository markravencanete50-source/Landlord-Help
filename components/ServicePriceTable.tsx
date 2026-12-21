import { lineText, discountPercent } from '@/lib/pricing'
import type { PriceLine } from '@/lib/pricing'

/** Pricing panel in the House of Lettings style: navy card, green prices, landlord and trade side by side. */
export function ServicePriceTable({ lines }: { lines: PriceLine[] }) {
  const hasNumbers = lines.some((l) => l.amount !== undefined)
  return (
    <div className="as-pricing">
      <div className="as-pricing__label">Pricing</div>
      <table className="as-price-table as-price-table--two">
        <caption className="sr-only">Pricing for this service</caption>
        {hasNumbers && (
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Landlord</th>
              <th scope="col">Trade</th>
            </tr>
          </thead>
        )}
        <tbody>
          {lines.map((l) => (
            <tr key={l.label}>
              <td>{l.label}</td>
              <td>{lineText(l, 'landlord')}</td>
              {hasNumbers && <td>{l.amount !== undefined ? lineText(l, 'agent') : '-'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {hasNumbers && (
        <p className="as-pricing__note">
          Trade price is for letting agents with a trade account ({discountPercent}% off the landlord price). Prices include VAT where it
          applies.
        </p>
      )}
    </div>
  )
}
