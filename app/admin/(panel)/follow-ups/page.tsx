import { FollowUpItem, PageHead, Tabs } from '@/components/admin/parts'
import { addDays, today } from '@/lib/crm'
import type { FollowUp } from '@/lib/crm'
import { listOpenFollowUps } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

export default async function FollowUpsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireAdmin()
  const { show = 'due' } = await searchParams
  const all = await listOpenFollowUps()
  const now = today()
  const month = addDays(now, 30)
  const tabs: [string, string, (f: FollowUp) => boolean, string][] = [
    ['due', 'Due now', (f) => f.due <= now, 'Nothing is due. Follow-ups are planned for you when an order is completed.'],
    ['soon', 'Next 30 days', (f) => f.due > now && f.due <= month, 'Nothing is planned for the next 30 days.'],
    ['renewals', 'All renewals', (f) => f.kind === 'renewal', 'Renewals appear once a certificate order is completed.'],
    ['all', 'Everything planned', () => true, 'Nothing is planned yet.'],
  ]
  const active = tabs.find(([id]) => id === show) ?? tabs[0]
  const list = all.filter(active[2])
  return (
    <>
      <PageHead title="Follow-ups" sub="Renewals, offers and reminders to get back in touch." />
      <Tabs label="When" items={tabs.map(([id, text, test]) => ({ href: `/admin/follow-ups?show=${id}`, text, count: all.filter(test).length, on: id === active[0] }))} />
      {list.length ? (
        <ul className="adm-list">
          {list.map((f) => (
            <FollowUpItem key={f.id} f={f} showContact />
          ))}
        </ul>
      ) : (
        <p className="adm-empty">{active[3]}</p>
      )}
    </>
  )
}
