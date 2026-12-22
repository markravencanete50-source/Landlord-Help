import { REVIEWED_ON } from '@/lib/service-depth'
import type { Source } from '@/lib/service-depth'

/** Where the facts come from and when they were last checked. */
export function Sources({ sources }: { sources: Source[] }) {
  return (
    <div className="sources">
      <h2>Where this comes from</h2>
      <p>
        Checked against these sources on <time dateTime={REVIEWED_ON.iso}>{REVIEWED_ON.text}</time>. Written for England unless stated.
        General information, not legal advice.
      </p>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
