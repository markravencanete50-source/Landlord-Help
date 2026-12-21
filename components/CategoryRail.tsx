'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { formatGBP } from '@/lib/pricing'

export type RailItem = { id: string; title: string; blurb: string; image: string; accent: string; from: number | null }

/** Photo-led category cards. Desktop is a grid; phones get a swipe row with dots, arrows and a counter. */
export function CategoryRail({ items }: { items: RailItem[] }) {
  const railRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(1)
  const stepOf = () => {
    const card = railRef.current?.querySelector<HTMLElement>('.hs-card')
    return card ? card.offsetWidth + 14 : 0
  }
  const onScroll = () => {
    const el = railRef.current
    const step = stepOf()
    if (!el || !step) return
    setCurrent(Math.min(items.length, Math.round(el.scrollLeft / step) + 1))
  }
  const goTo = (n: number) => {
    const el = railRef.current
    const step = stepOf()
    if (!el || !step) return
    const target = Math.max(1, Math.min(items.length, n))
    el.scrollTo({ left: (target - 1) * step, behavior: 'smooth' })
  }
  return (
    <>
      <div className="hs-grid" ref={railRef} onScroll={onScroll}>
        {items.map((c) => (
          <Link
            key={c.id}
            href={`/services/${c.id}`}
            className="hs-card"
            style={{ ['--accent' as string]: c.accent }}
            aria-label={`${c.title}. View services`}
          >
            <div className="hs-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt="" loading="lazy" decoding="async" width={600} height={400} />
            </div>
            <div className="hs-body">
              <h3 className="hs-name">{c.title}</h3>
              <p className="hs-blurb">{c.blurb}</p>
              {c.from !== null && <p className="hs-from">From {formatGBP(c.from)}</p>}
            </div>
          </Link>
        ))}
      </div>
      <div className="hs-swipe">
        <div className="hs-swipe-bar">
          <div className="hs-dots" role="group" aria-label="Choose a service group">
            {items.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className="hs-dot"
                aria-label={`${i + 1} of ${items.length}: ${c.title}`}
                aria-current={current === i + 1 ? 'true' : undefined}
                onClick={() => goTo(i + 1)}
              >
                <span />
              </button>
            ))}
          </div>
          <div className="hs-arrows">
            <button type="button" className="hs-arrow" aria-label="Previous group" disabled={current <= 1} onClick={() => goTo(current - 1)}>
              &larr;
            </button>
            <button type="button" className="hs-arrow" aria-label="Next group" disabled={current >= items.length} onClick={() => goTo(current + 1)}>
              &rarr;
            </button>
          </div>
        </div>
        <span className="hs-hint" aria-live="polite">
          Swipe to see more &middot; {current} of {items.length}
        </span>
        <Link href="/services" className="hs-all">
          See all services &rarr;
        </Link>
      </div>
    </>
  )
}
