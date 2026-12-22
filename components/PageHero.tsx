import Link from 'next/link'
import type { ReactNode } from 'react'
import { breadcrumbLd } from '@/lib/seo'
import { Breadcrumbs } from './Breadcrumbs'
import { JsonLd } from './JsonLd'
import styles from './PageHero.module.css'

type Cta = { label: string; href: string; variant?: 'solid' | 'ghost' }

export type PageHeroProps = {
  crumbs?: { name: string; href?: string }[]
  title: string
  subtitle?: ReactNode
  ctas?: Cta[]
  /** Photograph that fills the right side of the header (a band under the text on phones). */
  image?: string
  imageAlt?: string
  /** Extra content, for example the price. Under the title when there is a picture, otherwise on the right. */
  aside?: ReactNode
}

export function PageHero({ crumbs, title, subtitle, ctas = [], image, imageAlt = '', aside }: PageHeroProps) {
  const picture = Boolean(image)
  const layout = [styles.hero, 'on-dark', picture ? styles.withPhoto : aside ? styles.plainAside : '', title.length > 26 ? styles.long : '']
  return (
    <section className={layout.filter(Boolean).join(' ')}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {image && <img className={styles.photo} src={image} alt={imageAlt} width={1200} height={900} />}
      <div className={styles.grid}>
        <div className={styles.text}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {crumbs && <JsonLd data={breadcrumbLd(crumbs)} />}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.sub}>{subtitle}</p>}
          {ctas.length > 0 && (
            <div className={styles.cta}>
              {ctas.map((c) => (
                <Link key={c.href + c.label} href={c.href} className={`btn ${c.variant === 'ghost' ? 'btn--ghost' : 'btn--sun'}`}>
                  {c.label}
                </Link>
              ))}
            </div>
          )}
          {picture && aside}
        </div>
        {!picture && aside && <div className={styles.aside}>{aside}</div>}
      </div>
    </section>
  )
}
