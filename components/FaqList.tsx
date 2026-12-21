import type { Faq } from '@/lib/services'

export function FaqList({ faqs, center = false }: { faqs: Faq[]; center?: boolean }) {
  return (
    <ul className={center ? 'faq faq--center' : 'faq'}>
      {faqs.map((f, i) => (
        <li key={f.q} data-reveal="" style={{ '--d': Math.min(i, 3) } as React.CSSProperties}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </li>
      ))}
    </ul>
  )
}
