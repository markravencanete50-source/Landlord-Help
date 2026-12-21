'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AudienceSwitch } from './AudienceSwitch'
import { useAudience } from '@/lib/audience'
import { discountPercent, formatGBP, lineText, priceFor } from '@/lib/pricing'
import { CATEGORIES, servicePath, servicesIn } from '@/lib/services'
import type { Service } from '@/lib/services'

function CardPrice({ s, audience }: { s: Service; audience: 'landlord' | 'agent' }) {
  const note = s.price === null ? s.priceText ?? 'Quote on request' : [s.from ? 'From' : '', s.unit ?? ''].filter(Boolean).join(' ') || 'Fixed price'
  return (
    <div className="as-card__price">
      <div className="as-card__fig">{s.price === null ? 'Quote' : formatGBP(priceFor(s.price, audience))}</div>
      <div className="as-card__unit">{note}</div>
    </div>
  )
}

/** The catalogue: a category jump bar and one expandable card per service, in the House of Lettings style. */
export function ServiceCatalogue() {
  const audience = useAudience()
  const [open, setOpen] = useState<string | null>(null)
  const toggle = (id: string) => setOpen((cur) => (cur === id ? null : id))
  return (
    <>
      <div className="as-jump-bar">
        <div className="as-jump-inner">
          {CATEGORIES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="as-jump-link">
              {c.title}
            </a>
          ))}
        </div>
      </div>

      <section className="as-section" aria-label="Services by group">
        <div className="as-section-in">
          <div className="toggle-row">
            <AudienceSwitch variant="light" />
            <p className="small soft" style={{ margin: 0 }} aria-live="polite">
              {audience === 'agent'
                ? `Trade prices shown, ${discountPercent}% below the landlord price.`
                : 'Landlord prices shown. Letting agents can switch to trade prices.'}
            </p>
          </div>
          {CATEGORIES.map((c, ci) => (
            <div key={c.id} id={c.id} className="as-cat">
              <div className="as-cat__head">
                <div className="as-cat__title">
                  <span className="as-cat__num">{ci + 1}</span>
                  <h2>
                    <Link href={`/services/${c.id}`}>{c.title}</Link>
                  </h2>
                </div>
                <p className="as-cat__blurb">{c.blurb}</p>
              </div>
              <div className="as-list">
                {servicesIn(c.id).map((s) => {
                  const isOpen = open === s.id
                  return (
                    <div key={s.id} className={`as-card${isOpen ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="as-card__head"
                        onClick={() => toggle(s.id)}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${s.id}`}
                      >
                        <div className="as-card__main">
                          <div className="as-card__name">{s.name}</div>
                          <div className="as-card__tag">{s.tagline}</div>
                        </div>
                        <CardPrice s={s} audience={audience} />
                        <span className="as-card__chev" aria-hidden="true">
                          &#9662;
                        </span>
                      </button>

                      <div className="as-card__body" id={`panel-${s.id}`} role="region" aria-label={`${s.name} details`}>
                        <div className="as-detail-grid">
                          <div>
                            <div className="as-label">What it is</div>
                            <p className="as-text">{s.whatItIs}</p>
                            <p className="as-aud">
                              <strong>{audience === 'agent' ? 'For letting agents' : 'For landlords'}</strong>
                              {audience === 'agent' ? s.forAgents : s.forLandlords}
                            </p>
                            <div className="as-label as-label--next">What&rsquo;s included</div>
                            <ul className="as-incl">
                              {s.included.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="as-pricing">
                              <div className="as-pricing__label">Pricing</div>
                              <table className="as-price-table">
                                <tbody>
                                  {s.pricing.map((line) => (
                                    <tr key={line.label}>
                                      <td>{line.label}</td>
                                      <td>{lineText(line, audience)}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            <div className="as-know">
                              <div className="as-know__label">Good to know</div>
                              <ul>
                                {s.goodToKnow.map((note) => (
                                  <li key={note}>{note}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="as-order">
                          <Link href={`/quote?services=${s.id}&audience=${audience}`} className="btn">
                            {s.price === null ? 'Get a quote' : 'Book this service'}
                          </Link>
                          <Link href={servicePath(s)} className="textlink">
                            Full details and questions
                          </Link>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
