import Link from 'next/link'
import type { ReactNode } from 'react'
import { Breadcrumbs } from './Breadcrumbs'
import styles from './PageHero.module.css'

type Cta = { label: string; href: string; variant?: 'solid' | 'ghost' }

export type PageHeroProps = {
  crumbs?: { name: string; href?: string }[]
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  note?: string
  ctas?: Cta[]
  /** Photo card on the right. */
  image?: string
  imageAlt?: string
  float?: { label: string; value: string; sub?: string }
  /** Custom right-hand content (for example a price panel). Used instead of the photo. */
  aside?: ReactNode
  /** Extra content under the buttons, in the copy column. */
  children?: ReactNode
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export function PageHero({ crumbs, eyebrow, title, subtitle, note, ctas = [], image, imageAlt = '', float, aside, children }: PageHeroProps) {
  const hasRight = Boolean(image || aside)
  return (
    <section className={`${styles.hero}${hasRight ? '' : ` ${styles.compact}`} on-dark`}>
      <span className={styles.orb} aria-hidden="true" />
      <div className={`${styles.grid}${hasRight ? '' : ` ${styles.single}`}`}>
        <div className={styles.text}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && (
            <span className={styles.eyebrow}>
              <span className={styles.dot} aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.sub}>{subtitle}</p>}
          {note && <p className={styles.note}>{note}</p>}
          {ctas.length > 0 && (
            <div className={styles.cta}>
              {ctas.map((c, i) => {
                const solid = c.variant !== 'ghost'
                return (
                  <Link key={c.href + i} href={c.href} className={`${styles.btn} ${solid ? styles.btnSolid : styles.btnGhost}`}>
                    {c.label}
                    {solid && <Arrow />}
                  </Link>
                )
              })}
            </div>
          )}
          {children && <div className={styles.slot}>{children}</div>}
        </div>
        {aside && <div className={styles.media}>{aside}</div>}
        {!aside && image && (
          <div className={styles.media}>
            <div className={styles.imgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.img} src={image} alt={imageAlt} width={1024} height={1536} loading="eager" />
            </div>
            {float && (
              <div className={styles.float}>
                <span className={styles.floatLabel}>{float.label}</span>
                <span className={styles.floatVal}>{float.value}</span>
                {float.sub && <span className={styles.floatSub}>{float.sub}</span>}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
