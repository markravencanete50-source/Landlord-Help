import { formatGBP, priceFor } from '@/lib/pricing'
import type { Audience } from '@/lib/pricing'
import { getService, headlinePrice } from '@/lib/services'

/** Running estimate beside the quote form (a bar at the bottom of the screen on phones). */
export function QuoteSummary({ services, audience, properties }: { services: string[]; audience: Audience; properties: number }) {
  const chosen = services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s))
  const priced = chosen.filter((s) => s.price !== null)
  const quoted = chosen.length - priced.length
  const total = priced.reduce((n, s) => n + priceFor(s.price as number, audience), 0) * properties
  const figure = priced.length > 0 ? `from ${formatGBP(total)}` : chosen.length > 0 ? 'Quoted for you' : formatGBP(0)
  const count = `${chosen.length} ${chosen.length === 1 ? 'service' : 'services'}${properties > 1 ? `, ${properties} properties` : ''}`
  return (
    <aside className="qsum" aria-label="Your estimate">
      <div className="qsum__top">
        <div>
          <p className="qsum__label">{audience === 'agent' ? 'Trade estimate' : 'Your estimate'}</p>
          <p className="qsum__count">{count}</p>
        </div>
        <p className="qsum__total" aria-live="polite">
          {figure}
        </p>
      </div>
      <div className="qsum__more">
        {chosen.length === 0 ? (
          <p>Choose a service to see the price.</p>
        ) : (
          <ul>
            {chosen.map((s) => (
              <li key={s.id}>
                <span>{s.short}</span>
                <span>{headlinePrice(s, audience)}</span>
              </li>
            ))}
          </ul>
        )}
        {properties > 1 && <p>Counted for {properties} properties.</p>}
        {quoted > 0 && priced.length > 0 && <p>Services priced on request are not in the total.</p>}
        {services.includes('referencing-service') && <p>Referencing is counted for one applicant.</p>}
        <p>The final price can depend on size, extras and location. We confirm it before anything is booked.</p>
      </div>
    </aside>
  )
}
