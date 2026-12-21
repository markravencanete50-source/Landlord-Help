import Link from 'next/link'
import type { CSSProperties } from 'react'

export function CtaBand({ title, text, primary, secondary }: {
  title: string
  text: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
}) {
  return (
    <section className="sec sec--green on-dark" aria-labelledby="cta-band-title">
      <div className="wrap split split--even">
        <h2 id="cta-band-title" className="head" data-reveal="" style={{ maxWidth: '16ch' }}>
          {title}
        </h2>
        <div data-reveal="" style={{ '--d': 1 } as CSSProperties}>
          <p className="lead">{text}</p>
          <div className="btn-row" style={{ marginTop: 28 }}>
            <Link href={primary.href} className="btn">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn btn--ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
