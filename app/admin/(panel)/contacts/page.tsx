import Link from 'next/link'
import { PageHead, Search, Tabs, serviceNames } from '@/components/admin/parts'
import { showDay } from '@/lib/crm'
import type { Contact } from '@/lib/crm'
import { listContacts } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'

const FILTERS: [string, string, (c: Contact) => boolean][] = [
  ['all', 'Everyone', () => true],
  ['landlord', 'Landlords', (c) => c.type === 'landlord'],
  ['agent', 'Agents', (c) => c.type === 'agent'],
  ['repeat', 'Ordered more than once', (c) => c.orderCount > 1],
  ['offers', 'Happy to get offers', (c) => c.marketing === 'yes'],
]

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ show?: string; q?: string }> }) {
  await requireAdmin()
  const { show = 'all', q = '' } = await searchParams
  const all = await listContacts()
  const words = String(q).toLowerCase().split(/\s+/).filter(Boolean)
  const active = FILTERS.find(([id]) => id === show) ?? FILTERS[0]
  const list = all.filter((c) =>
    words.length ? words.every((w) => `${c.name} ${c.email} ${c.phone} ${c.company} ${serviceNames(c.services)}`.toLowerCase().includes(w)) : active[2](c),
  )
  const title = words.length ? 'Contacts' : active[0] === 'landlord' ? 'Landlords' : active[0] === 'agent' ? 'Agents' : 'Contacts'
  return (
    <>
      <PageHead title={title} sub="Everyone who has ordered or got in touch is saved here automatically.">
        {/* A plain link: this downloads a file. */}
        <a href="/admin/contacts/export" className="adm-btn adm-btn--plain" download>
          Download as a spreadsheet
        </a>
      </PageHead>
      <Search path="/admin/contacts" q={String(q)} placeholder="Name, company, email, phone or service" />
      <Tabs label="Filter contacts" items={FILTERS.map(([id, text, test]) => ({ href: `/admin/contacts?show=${id}`, text, count: all.filter(test).length, on: !words.length && id === active[0] }))} />
      {list.length ? (
        <div className="adm-tablebox">
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Type</th>
                <th scope="col">Contact</th>
                <th scope="col">Has ordered</th>
                <th scope="col">Requests</th>
                <th scope="col">Last one</th>
                <th scope="col">Offers</th>
              </tr>
            </thead>
            <tbody>
              {list.map((c) => (
                <tr key={c.id}>
                  <td className="is-head">
                    <Link href={`/admin/contacts/${c.id}`}>{c.name}</Link>
                    <small>{c.company}</small>
                  </td>
                  <td data-label="Type">
                    <span className={`adm-tag adm-tag--${c.type}`}>{c.type === 'agent' ? 'Agent' : 'Landlord'}</span>
                  </td>
                  <td data-label="Contact">
                    <span className="adm-line">{c.phone}</span>
                    <span className="adm-line">{c.email}</span>
                  </td>
                  <td data-label="Has ordered">{serviceNames(c.services) || 'Nothing yet'}</td>
                  <td data-label="Requests">{c.orderCount}</td>
                  <td data-label="Last one" className="is-num">{showDay(c.lastOrderAt)}</td>
                  <td data-label="Offers">{c.marketing === 'yes' ? 'Agreed' : c.marketing === 'no' ? 'Said no' : 'Not agreed'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="adm-empty">{words.length ? 'No contacts match that search.' : 'No contacts here yet. Everyone who sends a form is saved automatically.'}</p>
      )}
    </>
  )
}
