import Link from 'next/link'
import type { ReactNode } from 'react'
import { finishFollowUpAction, moveFollowUpAction } from '@/app/admin/actions'
import { KIND_LABEL, PAYMENT_LABEL, showDay, stageOf, today } from '@/lib/crm'
import type { FollowUp, Order } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { getService } from '@/lib/services'
import { SubmitButton } from './SubmitButton'

export function StatusTag({ order }: { order: Pick<Order, 'kind' | 'status'> }) {
  return <span className={`adm-tag adm-tag--${order.status}`}>{stageOf(order.kind, order.status).label}</span>
}

export function PaymentTag({ order }: { order: Pick<Order, 'payment'> }) {
  return order.payment ? <span className={`adm-tag adm-pay adm-pay--${order.payment}`}>{PAYMENT_LABEL[order.payment]}</span> : null
}

export function Due({ day }: { day: string }) {
  if (!day) return null
  const now = today()
  const state = day < now ? 'late' : day === now ? 'today' : 'later'
  return <span className={`adm-due adm-due--${state}`}>{state === 'late' ? `Overdue, ${showDay(day)}` : state === 'today' ? 'Today' : showDay(day)}</span>
}

export const serviceNames = (ids: string[]) => ids.map((i) => getService(i)?.short ?? i).join(', ')

export function FollowUpItem({ f, showContact = false }: { f: FollowUp; showContact?: boolean }) {
  return (
    <li className="adm-item">
      <div>
        {showContact && <Link href={`/admin/contacts/${f.contactId}`}>{f.contactName}</Link>}
        <p>{f.reason}</p>
        {f.status === 'open' && f.kind === 'renewal' && f.mayMarket === false && (
          <p className="adm-muted">They have not agreed to reminder emails. Check before contacting them.</p>
        )}
        {f.status === 'open' ? <Due day={f.due} /> : <span className="adm-muted">Done. {f.outcome}</span>}
      </div>
      {f.status === 'open' && (
        <details className="adm-more">
          <summary>Update</summary>
          <form action={finishFollowUpAction} className="adm-form">
            <input type="hidden" name="id" value={f.id} />
            <label>
              What happened?
              <input name="outcome" className="input" placeholder="Booked again, not needed, no answer" />
            </label>
            <SubmitButton>Mark as done</SubmitButton>
          </form>
          <form action={moveFollowUpAction} className="adm-form">
            <input type="hidden" name="id" value={f.id} />
            <label>
              Move to another day
              <input name="due" type="date" className="input" defaultValue={f.due} required />
            </label>
            <SubmitButton kind="plain">Change date</SubmitButton>
          </form>
        </details>
      )}
    </li>
  )
}

export const placeOf = (o: Order) => (o.properties[0] ? `${o.properties[0].postcode}${o.properties.length > 1 ? ` and ${o.properties.length - 1} more` : ''}` : '')

export const priceOf = (o: Order) => (o.agreedPrice !== null ? formatGBP(o.agreedPrice) : o.estimate !== null ? `${o.lines?.length && !o.lines.some((l) => l.from) ? '' : 'from '}${formatGBP(o.estimate)}` : '')

export function PageHead({ title, sub, children }: { title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <header className="adm-top">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children && <div className="adm-row">{children}</div>}
    </header>
  )
}

export function Stats({ items }: { items: { label: string; value: ReactNode; href?: string; alert?: boolean }[] }) {
  return (
    <ul className="adm-stats">
      {items.map(({ label, value, href, alert }) => {
        const inside = (
          <>
            <strong>{value}</strong>
            <span>{label}</span>
          </>
        )
        return (
          <li key={label} className={alert ? 'is-alert' : undefined}>
            {href ? <Link href={href}>{inside}</Link> : <div>{inside}</div>}
          </li>
        )
      })}
    </ul>
  )
}

export function Tabs({ label, items }: { label: string; items: { href: string; text: string; count: number; on: boolean }[] }) {
  return (
    <nav className="adm-pills" aria-label={label}>
      {items.map((t) => (
        <Link key={t.href} href={t.href} aria-current={t.on ? 'page' : undefined}>
          {t.text} <span>{t.count}</span>
        </Link>
      ))}
    </nav>
  )
}

export function Search({ path, q, placeholder }: { path: string; q: string; placeholder: string }) {
  return (
    <form className="adm-search" role="search" action={path}>
      <input type="search" name="q" defaultValue={q} className="input" aria-label="Search" placeholder={placeholder} />
      <button type="submit" className="adm-btn adm-btn--plain">Search</button>
      {q && <Link href={path}>Clear</Link>}
    </form>
  )
}

/** One row per order. On a phone each row becomes a card (see .adm-table in admin.css). */
export function OrderTable({ orders, kind = 'order' }: { orders: Order[]; kind?: Order['kind'] | 'mixed' }) {
  const jobs = kind === 'order' || kind === 'mixed'
  return (
    <div className="adm-tablebox">
      <table className="adm-table">
        <thead>
          <tr>
            <th scope="col">{kind === 'mixed' ? 'Number' : 'Customer'}</th>
            <th scope="col">{kind === 'message' ? 'Message' : 'Services'}</th>
            {jobs && <th scope="col">Property</th>}
            {jobs && <th scope="col">Price</th>}
            <th scope="col">Stage</th>
            {kind !== 'mixed' && <th scope="col">Next step</th>}
            <th scope="col">Received</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="is-head">
                <Link href={`/admin/orders/${o.id}`}>{kind === 'mixed' ? o.number : o.name}</Link>
                <small>{kind === 'mixed' ? KIND_LABEL[o.kind] : [o.number, o.company].filter(Boolean).join(', ')}</small>
              </td>
              <td data-label={kind === 'message' ? 'Message' : 'Services'}>{o.kind === 'message' ? `${o.notes.slice(0, 90)}${o.notes.length > 90 ? '...' : ''}` : serviceNames(o.services) || 'None chosen'}</td>
              {jobs && <td data-label="Property" className="is-num">{placeOf(o)}</td>}
              {jobs && <td data-label="Price" className="is-num">{priceOf(o)} <PaymentTag order={o} /></td>}
              <td data-label="Stage">
                <StatusTag order={o} />
              </td>
              {kind !== 'mixed' && (
                <td data-label="Next step">
                  {o.nextStep && (
                    <span className="adm-next">
                      {o.nextStep} <Due day={o.nextDue} />
                    </span>
                  )}
                </td>
              )}
              <td data-label="Received" className="is-num">{showDay(o.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
