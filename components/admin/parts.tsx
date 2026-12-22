import Link from 'next/link'
import { finishFollowUpAction, moveFollowUpAction } from '@/app/admin/actions'
import { showDay, stageOf, today } from '@/lib/crm'
import type { FollowUp, Order } from '@/lib/crm'
import { getService } from '@/lib/services'
import { SubmitButton } from './SubmitButton'

export function StatusTag({ order }: { order: Pick<Order, 'kind' | 'status'> }) {
  return <span className={`adm-tag adm-tag--${order.status}`}>{stageOf(order.kind, order.status).label}</span>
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

export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <ul className="adm-orders">
      {orders.map((o) => (
        <li key={o.id}>
          <div>
            <Link href={`/admin/orders/${o.id}`}>
              {o.number} {o.name}
            </Link>
            <p>
              {serviceNames(o.services) || (o.kind === 'message' ? o.notes.slice(0, 90) : 'No services chosen')}
              {o.properties[0] ? `, ${o.properties[0].postcode}` : ''}
              {o.properties.length > 1 ? ` and ${o.properties.length - 1} more` : ''}
            </p>
          </div>
          <StatusTag order={o} />
          <div className="adm-next">
            {o.nextStep ? (
              <>
                <span>{o.nextStep}</span>
                <Due day={o.nextDue} />
              </>
            ) : (
              <span className="adm-muted">{showDay(o.createdAt)}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
