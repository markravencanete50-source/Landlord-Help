import type { Faq } from '@/lib/services'

export function FaqList({ faqs, compact = false }: { faqs: Faq[]; compact?: boolean }) {
  return (
    <ul className={compact ? 'faq faq--compact' : 'faq'}>
      {faqs.map((f, i) => (
        <li key={f.q} data-reveal={Math.min(i, 3)} style={{ '--d': Math.min(i, 3) } as React.CSSProperties}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </li>
      ))}
    </ul>
  )
}
