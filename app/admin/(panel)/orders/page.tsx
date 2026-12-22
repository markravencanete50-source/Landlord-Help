import { OrderList } from '@/components/admin/OrderList'
import type { ListParams } from '@/components/admin/OrderList'

export default function Page({ searchParams }: { searchParams: ListParams }) {
  return <OrderList params={searchParams} kind="order" path="/admin/orders" title="Orders" sub="Every job ordered on the website or added by hand." empty="No orders at this stage." />
}
