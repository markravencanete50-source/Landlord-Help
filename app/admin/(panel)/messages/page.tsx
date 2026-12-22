import { OrderList } from '@/components/admin/OrderList'
import type { ListParams } from '@/components/admin/OrderList'

export default function Page({ searchParams }: { searchParams: ListParams }) {
  return <OrderList params={searchParams} kind="message" path="/admin/messages" title="Messages" sub="Sent from the contact form on the website." empty="No messages at this stage." />
}
