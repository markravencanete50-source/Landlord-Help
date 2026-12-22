import Link from 'next/link'
import { showDay } from '@/lib/crm'
import type { Order } from '@/lib/crm'
import { serviceNames } from './parts'

export function OrderVisits({ orders }: { orders: Order[] }) {
  return (
    <div className="adm-tablebox">
      <table className="adm-table">
        <thead>
          <tr>
            <th scope="col">Customer</th>
            <th scope="col">Date</th>
            <th scope="col">Services</th>
            <th scope="col">Address</th>
            <th scope="col">Phone</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td className="is-head">
                <Link href={`/admin/orders/${o.id}`}>{o.name}</Link>
                <small>{o.number}</small>
              </td>
              <td data-label="Date" className="is-num">{showDay(o.visitDate) || 'Not set'}</td>
              <td data-label="Services">{serviceNames(o.services)}</td>
              <td data-label="Address">
                {o.properties.map((p, i) => (
                  <span key={i} className="adm-line">
                    {p.address}, {p.postcode}
                  </span>
                ))}
              </td>
              <td data-label="Phone" className="is-num">{o.phone && <a href={`tel:${o.phone.replace(/[^+\d]/g, '')}`}>{o.phone}</a>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
