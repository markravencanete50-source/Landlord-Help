import { lineText } from '@/lib/pricing'
import type { PriceLine } from '@/lib/pricing'
import { Aud } from './Aud'

/** Price breakdown for one service, at the visitor's landlord or trade rate. */
export function ServicePriceTable({ lines }: { lines: PriceLine[] }) {
  return (
    <table className="ptable">
      <caption className="sr-only">Price breakdown for this service</caption>
      <tbody>
        {lines.map((l) => (
          <tr key={l.label}>
            <th scope="row">{l.label}</th>
            <td>{l.amount === undefined ? lineText(l, 'landlord') : <Aud landlord={lineText(l, 'landlord')} agent={lineText(l, 'agent')} />}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
