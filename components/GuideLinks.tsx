import Link from 'next/link'
import type { Guide } from '@/lib/guides'

/** Links to guides, each with the line that says what it answers. */
export function GuideLinks({ guides, title, id }: { guides: Guide[]; title: string; id: string }) {
  if (!guides.length) return null
  return (
    <section className="glinks" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>{g.title}</Link>
            <span>{g.summary}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
