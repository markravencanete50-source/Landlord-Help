import Link from 'next/link'

export function CtaBand({ title, text, primary, secondary }: {
  title: string
  text: string
  primary: { href: string; label: string }
  secondary?: { href: string; label: string }
}) {
  return (
    <section className="cta-band on-dark" aria-labelledby="cta-band-title">
      <div className="cta-banner" data-reveal="">
        <div>
          <h2 id="cta-band-title">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-banner-btns">
          <Link href={primary.href} className="btn btn--sun">
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn btn--ghost">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
