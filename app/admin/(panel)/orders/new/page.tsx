import Link from 'next/link'
import { NewOrderForm } from '@/components/admin/NewOrderForm'
import { PageHead } from '@/components/admin/parts'
import { getContact } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { CATEGORIES, headlinePrice, servicesIn } from '@/lib/services'

export default async function NewOrderPage({ searchParams }: { searchParams: Promise<{ contact?: string }> }) {
  await requireAdmin()
  const { contact } = await searchParams
  const c = contact && /^[a-f0-9]{24}$/.test(contact) ? (await getContact(contact))?.contact : undefined
  return (
    <>
      <p className="adm-back">
        <Link href="/admin/orders">All orders</Link>
      </p>
      <PageHead title="Add an order" sub="For jobs taken by phone, email or in person. The customer is not emailed." />
      <NewOrderForm
        customer={c && { name: c.name, email: c.email, phone: c.phone, company: c.company, type: c.type }}
        groups={CATEGORIES.map((g) => ({ name: g.title, services: servicesIn(g.id).map((s) => ({ id: s.id, name: s.name, price: headlinePrice(s) })) }))}
      />
    </>
  )
}
