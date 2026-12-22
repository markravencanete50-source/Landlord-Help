import Link from 'next/link'
import { notFound } from 'next/navigation'
import { noteAction, orderAction, statusAction } from '@/app/admin/actions'
import { PageHead, StatusTag } from '@/components/admin/parts'
import { SubmitButton } from '@/components/admin/SubmitButton'
import { KIND_LABEL, showDay, showTime, stagesFor } from '@/lib/crm'
import { formatGBP } from '@/lib/pricing'
import { getContact, getOrder } from '@/lib/server/crm'
import { requireAdmin } from '@/lib/server/session'
import { getService, headlinePrice } from '@/lib/services'

const LIST = { order: ['/admin/orders', 'All orders'], message: ['/admin/messages', 'All messages'], trade: ['/admin/trade', 'All trade accounts'] }

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const o = await getOrder(id)
  if (!o) notFound()
  const person = await getContact(o.contactId)
  const stages = stagesFor(o.kind)
  const main = stages.filter((s) => s.id !== 'cancelled')
  const at = main.findIndex((s) => s.id === o.status)
  const next = at >= 0 ? main[at + 1] : undefined
  const history = (person?.activity ?? []).filter((a) => a.orderId === o.id)
  return (
    <>
      <p className="adm-back">
        <Link href={LIST[o.kind][0]}>{LIST[o.kind][1]}</Link>
      </p>
      <PageHead
        title={
          <>
            {o.number} {o.name} <StatusTag order={o} />
          </>
        }
        sub={`${KIND_LABEL[o.kind]} received ${showTime(o.createdAt)}`}
      />

      <ol className="adm-stages">
        {main.map((s, i) => (
          <li key={s.id} className={i < at ? 'is-done' : undefined} aria-current={i === at ? 'step' : undefined}>
            {s.label}
          </li>
        ))}
      </ol>

      <div className="adm-cols">
        <div>
          <section className="adm-box adm-box--key">
            <h2>Next step</h2>
            <form action={orderAction} className="adm-form adm-form--2" key={`${o.status}${o.updatedAt}`}>
              <input type="hidden" name="id" value={o.id} />
              {/* First submit button = what Enter does. It saves without moving the order on. */}
              <button type="submit" className="sr-only" tabIndex={-1} aria-hidden="true" />
              <label className="is-wide">
                What needs to happen
                <input name="nextStep" className="input" defaultValue={o.nextStep} maxLength={200} />
              </label>
              <label>
                Do it by
                <input name="nextDue" type="date" className="input" defaultValue={o.nextDue} />
              </label>
              {o.kind === 'order' ? (
                <>
                  <label>
                    Visit date
                    <input name="visitDate" type="date" className="input" defaultValue={o.visitDate} />
                  </label>
                  <label>
                    Agreed price (£)
                    <input name="agreedPrice" type="number" min="0" step="0.01" className="input" defaultValue={o.agreedPrice ?? ''} />
                  </label>
                </>
              ) : null}
              <div className="is-wide adm-row">
                {next && (
                  <SubmitButton name="status" value={next.id}>
                    Move to {next.label}
                  </SubmitButton>
                )}
                <SubmitButton kind="plain">Save details</SubmitButton>
              </div>
            </form>
            <div>
              <details className="adm-more">
                <summary>Change stage</summary>
                <form action={statusAction} className="adm-form" key={o.status}>
                  <input type="hidden" name="id" value={o.id} />
                  <label>
                    Stage
                    <select name="status" className="input" defaultValue={o.status}>
                      {stages.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <SubmitButton kind="plain">Change</SubmitButton>
                </form>
              </details>
            </div>
          </section>

          {o.services.length > 0 && (
            <section className="adm-box">
              <h2>{o.kind === 'trade' ? 'Services they are interested in' : 'Services'}</h2>
              <ul className="adm-lines">
                {o.services.map((s) => {
                  const svc = getService(s)
                  return (
                    <li key={s}>
                      <span>{svc?.name ?? s}</span>
                      <span>{svc ? headlinePrice(svc) : ''}</span>
                    </li>
                  )
                })}
                {o.estimate !== null && (
                  <li>
                    <strong>Website estimate</strong>
                    <strong>from {formatGBP(o.estimate)}</strong>
                  </li>
                )}
                {o.agreedPrice !== null && (
                  <li>
                    <strong>Agreed price</strong>
                    <strong>{formatGBP(o.agreedPrice)}</strong>
                  </li>
                )}
              </ul>
            </section>
          )}

          {o.properties.length > 0 && (
            <section className="adm-box">
              <h2>{o.properties.length > 1 ? `${o.properties.length} properties` : 'Property'}</h2>
              <ul className="adm-lines">
                {o.properties.map((p, i) => (
                  <li key={i}>
                    <span>
                      {p.address}, {p.postcode}
                    </span>
                    <span>{p.bedrooms ? `${p.bedrooms} bed` : ''}</span>
                  </li>
                ))}
              </ul>
              {o.preferredDate && <p>They asked for {showDay(o.preferredDate)}.</p>}
            </section>
          )}

          {o.notes && (
            <section className="adm-box">
              <h2>{o.kind === 'message' ? 'Message' : 'Their notes'}</h2>
              <p className="adm-pre">{o.notes}</p>
            </section>
          )}
        </div>

        <div>
          <section className="adm-box">
            <h2>Contact</h2>
            <p>
              <Link href={`/admin/contacts/${o.contactId}`}>{o.name}</Link>
              {o.company && <><br />{o.company}</>}
              {o.branch && <><br />{o.branch}</>}
              {o.reference && <><br />Their reference: {o.reference}</>}
            </p>
            <p>
              {o.phone && <><a href={`tel:${o.phone.replace(/[^+\d]/g, '')}`}>{o.phone}</a><br /></>}
              <a href={`mailto:${o.email}`}>{o.email}</a>
            </p>
          </section>
          <section className="adm-box">
            <h2>Notes and history</h2>
            <form action={noteAction} className="adm-form" key={history.length}>
              <input type="hidden" name="contactId" value={o.contactId} />
              <input type="hidden" name="orderId" value={o.id} />
              <label>
                Add a note
                <textarea name="note" className="input" rows={3} required />
              </label>
              <SubmitButton kind="plain">Save note</SubmitButton>
            </form>
            <ul className="adm-history">
              {history.map((a) => (
                <li key={a.id}>
                  <p>{a.text}</p>
                  <span className="adm-muted">
                    {a.by}, {showTime(a.at)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
