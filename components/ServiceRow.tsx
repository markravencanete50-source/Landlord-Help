import Link from 'next/link'
import { servicePath } from '@/lib/services'
import type { Service } from '@/lib/services'
import { ServicePrice } from './ServicePrice'

/** One line of the price list: name and summary, price, and a book link. */
export function ServiceRow({ service: s, level = 3 }: { service: Service; level?: 2 | 3 }) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <li className="prow">
      <div className="prow__main">
        <Heading className="prow__name">
          <Link href={servicePath(s)}>{s.name}</Link>
        </Heading>
        <p className="prow__tag">{s.tagline}</p>
      </div>
      <p className="prow__price">
        <ServicePrice service={s} />
      </p>
      <Link href={`/quote?services=${s.id}`} className="btn btn--outline prow__cta" aria-label={`${s.price === null ? 'Get a quote for' : 'Book'} ${s.name}`}>
        {s.price === null ? 'Quote' : 'Book'}
      </Link>
    </li>
  )
}
