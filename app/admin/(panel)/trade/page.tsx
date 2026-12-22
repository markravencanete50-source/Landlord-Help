import { OrderList } from '@/components/admin/OrderList'
import type { ListParams } from '@/components/admin/OrderList'

export default function Page({ searchParams }: { searchParams: ListParams }) {
  return <OrderList params={searchParams} kind="trade" path="/admin/trade" title="Trade accounts" sub="Letting and estate agents who asked to open an account." empty="No trade account requests at this stage." />
}
