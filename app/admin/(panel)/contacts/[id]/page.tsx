import Link from 'next/link'
import { notFound } from 'next/navigation'
import { contactAction, deleteContactAction, followUpAction, noteAction } from '@/app/admin/actions'
import { OfferBox } from '@/components/admin/OfferBox'
import { FollowUpItem, OrderTable, PageHead, Stats } from '@/components/admin/parts'
import { SubmitButton } from '@/components/admin/SubmitButton'
import { absoluteUrl } from '@/lib/config'
import { isOpen, showDay, showTime, suggestedServices } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { getContact } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { headlinePrice, servicePath } from '@/lib/services'

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const data = await getContact(id)
  if (!data) notFound()
  const { contact: c, orders, followUps, activity } = data
  const offers = suggestedServices(c.services).map((s) => ({ id: s.id, name: s.name, price: headlinePrice(s), url: absoluteUrl(servicePath(s)) }))
  const open = followUps.filter((f) => f.status === 'open')
  const jobs = orders.filter((o) => o.kind === 'order')
  return (
    <>
      <p className="adm-back">
        <Link href="/admin/contacts">All contacts</Link>
      </p>
      <PageHead
        title={
          <>
            {c.name} <span className={`adm-tag adm-tag--${c.type}`}>{c.type === 'agent' ? 'Agent' : 'Landlord'}</span>
          </>
        }
        sub={[c.company, c.email, c.phone, `Contact since ${showDay(c.createdAt)}`].filter(Boolean).join(', ')}
      >
        <Link href={`/admin/orders/new?contact=${c.id}`} className="adm-btn adm-btn--main">
          Add an order
        </Link>
        <a href={`mailto:${c.email}`} className="adm-btn adm-btn--plain">
          Email
        </a>
        {c.phone && (
          <a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`} className="adm-btn adm-btn--plain">
            Call
          </a>
        )}
      </PageHead>
      <Stats
        items={[
          { label: 'Orders', value: jobs.length },
          { label: 'Open now', value: orders.filter(isOpen).length },
          { label: 'Completed work', value: formatGBP(jobs.filter((o) => o.status === 'done').reduce((n, o) => n + (o.agreedPrice ?? 0), 0)) },
          { label: 'Follow-ups planned', value: open.length },
        ]}
      />

      <div className="adm-cols">
        <div>
          <section>
            <h2>Orders and messages</h2>
            <OrderTable orders={orders} kind="mixed" />
          </section>
          <section className="adm-box">
            <h2>Follow-ups</h2>
            {open.length > 0 ? (
              <ul className="adm-list adm-list--flat">
                {open.map((f) => (
                  <FollowUpItem key={f.id} f={f} />
                ))}
              </ul>
            ) : (
              <p className="adm-muted">None planned.</p>
            )}
            <form action={followUpAction} className="adm-form adm-form--2" key={followUps.length}>
              <input type="hidden" name="contactId" value={c.id} />
              <label>
                Remind me to
                <input name="reason" className="input" maxLength={200} placeholder="Ask about the EICR" required />
              </label>
              <label>
                On
                <input name="due" type="date" className="input" required />
              </label>
              <div className="is-wide">
                <SubmitButton kind="plain">Add follow-up</SubmitButton>
              </div>
            </form>
          </section>

          <section className="adm-box">
            <h2>Offer another service</h2>
            {c.marketing !== 'yes' ? (
              <p>
                {c.marketing === 'no' ? 'This person has asked not to get offers.' : 'This person has not agreed to get offers.'} You can still
                contact them about an order. If they tell you they are happy to hear about other services, change it under Details.
              </p>
            ) : offers.length ? (
              <OfferBox contactId={c.id} email={c.email} firstName={c.name.split(' ')[0]} offers={offers} />
            ) : (
              <p className="adm-muted">Suggestions appear once they have ordered a service.</p>
            )}
          </section>

        </div>

        <div>
          <section className="adm-box">
            <h2>Details</h2>
            <form action={contactAction} className="adm-form" key={`${c.marketingAt}${c.name}`}>
              <input type="hidden" name="id" value={c.id} />
              <label>
                Name
                <input name="name" className="input" defaultValue={c.name} required />
              </label>
              <label>
                Phone
                <input name="phone" className="input" defaultValue={c.phone} />
              </label>
              <label>
                Company
                <input name="company" className="input" defaultValue={c.company} />
              </label>
              <label>
                Type
                <select name="type" className="input" defaultValue={c.type}>
                  <option value="landlord">Landlord</option>
                  <option value="agent">Letting or estate agent</option>
                </select>
              </label>
              <label>
                Reminders and offers
                <select name="marketing" className="input" defaultValue={c.marketing}>
                  <option value="yes">Agreed</option>
                  <option value="not-asked">Not agreed yet</option>
                  <option value="no">Asked us not to</option>
                </select>
              </label>
              <label>
                Notes about them
                <textarea name="notes" className="input" rows={3} defaultValue={c.notes} />
              </label>
              <SubmitButton kind="plain">Save details</SubmitButton>
            </form>
          </section>
          <section className="adm-box">
            <h2>History</h2>
            <form action={noteAction} className="adm-form" key={activity.length}>
              <input type="hidden" name="contactId" value={c.id} />
              <label>
                Add a note
                <textarea name="note" className="input" rows={2} required />
              </label>
              <SubmitButton kind="plain">Save note</SubmitButton>
            </form>
            <ul className="adm-history">
              {activity.map((a) => (
                <li key={a.id}>
                  <p>{a.text}</p>
                  <span className="adm-muted">
                    {a.by}, {showTime(a.at)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <details className="adm-more adm-more--danger">
            <summary>Delete this person</summary>
            <p>This removes the contact, their orders, follow-ups and history for good. Use it when someone asks for their data to be deleted.</p>
            <form action={deleteContactAction}>
              <input type="hidden" name="id" value={c.id} />
              <SubmitButton kind="danger">Yes, delete everything</SubmitButton>
            </form>
          </details>
        </div>
      </div>
    </>
  )
}
