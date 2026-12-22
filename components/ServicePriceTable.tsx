import { lineText } from '@/lib/pricing'
import type { PriceLine } from '@/lib/pricing'

/** Price breakdown for one service. */
export function ServicePriceTable({ lines }: { lines: PriceLine[] }) {
  return (
    <table className="ptable">
      <caption className="sr-only">Price breakdown for this service</caption>
      <tbody>
        {lines.map((l) => (
          <tr key={l.label}>
            <th scope="row">{l.label}</th>
            <td>{lineText(l)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
