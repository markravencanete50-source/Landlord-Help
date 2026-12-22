import Link from 'next/link'
import { tryPaymentAction } from '@/app/admin/actions'
import { OrderTable, PageHead, Stats } from '@/components/admin/parts'
import { SubmitButton } from '@/components/admin/SubmitButton'
import { cardMoney } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { listOrders } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { stripeMode } from '@/lib/server/stripe'

const STATE = {
  off: 'Card payment is off. Customers can only send a request.',
  test: 'Test mode. Customers cannot see card payment. You can try it here with a Stripe test card, and no money moves.',
  live: 'Card payment is on. Customers can pay when they order.',
}

export default async function PaymentsPage() {
  await requireAdmin()
  const mode = stripeMode()
  const orders = (await listOrders()).filter((o) => o.payment)
  const paid = orders.filter((o) => o.amountPaid !== undefined)
  const chase = orders.filter((o) => o.payment === 'expired' || o.payment === 'failed')
  return (
    <>
      <PageHead title="Payments" sub={STATE[mode]}>
        {mode === 'test' && (
          <form action={tryPaymentAction}>
            <SubmitButton>Try a test payment</SubmitButton>
          </form>
        )}
        {mode !== 'off' && (
          <a className="adm-btn adm-btn--plain" href={`https://dashboard.stripe.com/${mode === 'test' ? 'test/' : ''}payments`} target="_blank" rel="noreferrer">
            Open Stripe
          </a>
        )}
      </PageHead>
      <Stats
        items={[
          { label: 'Paid by card, after refunds', value: formatGBP(paid.reduce((n, o) => n + cardMoney(o), 0)) },
          { label: 'Refunded', value: formatGBP(paid.reduce((n, o) => n + (o.amountRefunded ?? 0), 0)) },
          { label: 'Card payments', value: paid.length },
          { label: 'Did not finish paying', value: chase.length, alert: chase.some((o) => o.status === 'new') },
        ]}
      />
      {orders.length ? (
        <OrderTable orders={orders} />
      ) : (
        <p className="adm-empty">
          Orders paid by card show here. Orders sent as a request are under <Link href="/admin/orders">Orders</Link>.
        </p>
      )}
    </>
  )
}
