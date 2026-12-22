import { formatGBP } from '@/lib/pricing'
import { ruleFor } from '@/lib/order-price'
import type { Options } from '@/lib/order-price'
import { getService } from '@/lib/services'

/** The questions that change the price, for one property. Nothing shows for services with a single set price. */
export function PriceQuestions({ id, services, options, onChange }: { id: string; services: string[]; options: Options; onChange: (key: string, value: number) => void }) {
  const asked = services.filter((s) => ruleFor(s)?.versions || ruleFor(s)?.extras)
  return asked.map((s) => {
    const { versions, extras = [] } = ruleFor(s)!
    const version = options[`${s}.version`] ?? 0
    return (
      <fieldset key={s} className="field priceq">
        <legend>{getService(s)?.name}</legend>
        {versions && (
          <div className="radios">
            {versions.map((v, i) => (
              <label key={v.id} className="chip">
                <input type="radio" name={`${id}-${s}`} checked={version === i} onChange={() => onChange(`${s}.version`, i)} />
                <span>{v.label}</span>
                <span className="p">from {formatGBP(v.price)}</span>
              </label>
            ))}
          </div>
        )}
        {extras
          .filter((e) => !(e.id === 'other-day' && versions?.[version].id === 'inventory'))
          .map((e) => {
            const key = `${s}.${e.id}`
            const people = e.id === 'applicants'
            const price = people ? `${formatGBP(e.price)} each` : `+${formatGBP(e.price)}${e.max > 1 ? ' each' : ''}`
            const n = options[key] ?? (people ? 1 : 0)
            return e.max === 1 ? (
              <label key={key} className="chip">
                <input type="checkbox" checked={n === 1} onChange={(ev) => onChange(key, ev.target.checked ? 1 : 0)} />
                <span>{e.question}</span>
                <span className="p">{price}</span>
              </label>
            ) : (
              <div key={key} className="priceq__n">
                <label htmlFor={`${id}-${key}`}>
                  {e.question} <span className="p">{price}</span>
                </label>
                <select id={`${id}-${key}`} className="input" value={n} onChange={(ev) => onChange(key, Number(ev.target.value))}>
                  {Array.from({ length: e.max + (people ? 0 : 1) }, (_, i) => i + (people ? 1 : 0)).map((i) => (
                    <option key={i} value={i}>
                      {i === 0 ? 'None' : i}
                    </option>
                  ))}
                </select>
              </div>
            )
          })}
      </fieldset>
    )
  })
}
