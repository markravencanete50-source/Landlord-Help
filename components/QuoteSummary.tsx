import { formatGBP } from '@/lib/pricing'
import type { priceOrder } from '@/lib/order-price'
import { getService } from '@/lib/services'

/** Running total beside the order form (a bar at the bottom of the screen on phones). */
export function QuoteSummary({ services, properties, price }: { services: string[]; properties: number; price: ReturnType<typeof priceOrder> }) {
  const { lines, total, from, onRequest } = price
  const label = from || onRequest.length || !lines.length ? 'Your estimate' : 'Your total'
  const figure = lines.length > 0 ? `${from ? 'from ' : ''}${formatGBP(total)}` : services.length > 0 ? 'Quoted for you' : formatGBP(0)
  const count = `${services.length} ${services.length === 1 ? 'service' : 'services'}${properties > 1 ? `, ${properties} properties` : ''}`
  return (
    <aside className="qsum" aria-label={label}>
      <div className="qsum__top">
        <div>
          <p className="qsum__label">{label}</p>
          <p className="qsum__count">{count}</p>
        </div>
        <p className="qsum__total" aria-live="polite">
          {figure}
        </p>
      </div>
      <div className="qsum__more">
        {services.length === 0 ? (
          <p>Choose a service to see the price.</p>
        ) : (
          <ul>
            {lines.map((l) => (
              <li key={`${l.property}-${l.service}`}>
                <span>
                  {getService(l.service)?.short}
                  {(properties > 1 || l.detail) && <small>{[properties > 1 ? `Property ${l.property + 1}` : '', l.detail].filter(Boolean).join(': ')}</small>}
                </span>
                <span>{formatGBP(l.amount)}</span>
              </li>
            ))}
            {onRequest.map((s) => (
              <li key={s}>
                <span>{getService(s)?.short}</span>
                <span>On request</span>
              </li>
            ))}
          </ul>
        )}
        {onRequest.length > 0 && lines.length > 0 && <p>Services priced on request are not in the total.</p>}
        {lines.length > 0 && <p>Prices include VAT where it applies.</p>}
        {from && <p>Some prices can change with the size or location of the property. We tell you about any difference before work starts.</p>}
      </div>
    </aside>
  )
}
