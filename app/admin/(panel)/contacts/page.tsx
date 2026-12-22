import Link from 'next/link'
import { serviceNames } from '@/components/admin/parts'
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
  return (
    <>
      <div className="adm-title">
        <h1>Contacts</h1>
        {/* A plain link: this downloads a file. */}
        <a href="/admin/contacts/export" className="adm-btn adm-btn--plain" download>
          Download as a spreadsheet
        </a>
      </div>
      <form className="adm-search" role="search">
        <input type="search" name="q" defaultValue={q} className="input" aria-label="Search contacts" placeholder="Name, company, email, phone or service" />
        <button type="submit" className="adm-btn adm-btn--main">Search</button>
        {words.length > 0 && <Link href="/admin/contacts">Clear</Link>}
      </form>
      <nav className="adm-pills" aria-label="Filter contacts">
        {FILTERS.map(([id, label, test]) => (
          <Link key={id} href={`/admin/contacts?show=${id}`} aria-current={!words.length && id === active[0] ? 'page' : undefined}>
            {label} <span>{all.filter(test).length}</span>
          </Link>
        ))}
      </nav>
      {list.length ? (
        <ul className="adm-orders">
          {list.map((c) => (
            <li key={c.id}>
              <div>
                <Link href={`/admin/contacts/${c.id}`}>{c.name}</Link>
                <p>{[c.company, c.phone, c.email].filter(Boolean).join(', ')}</p>
              </div>
              <span className={`adm-tag adm-tag--${c.type}`}>{c.type === 'agent' ? 'Agent' : 'Landlord'}</span>
              <div className="adm-next">
                <span>{serviceNames(c.services) || 'Nothing ordered yet'}</span>
                <span className="adm-muted">
                  {c.orderCount} {c.orderCount === 1 ? 'request' : 'requests'}, last {showDay(c.lastOrderAt)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="adm-empty">{words.length ? 'No contacts match that search.' : 'No contacts here yet. Everyone who sends a form is saved automatically.'}</p>
      )}
    </>
  )
}
