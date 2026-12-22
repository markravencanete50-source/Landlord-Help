'use client'

import { useState } from 'react'
import { noteAction } from '@/app/admin/actions'
import { SubmitButton } from './SubmitButton'

export type Offer = { id: string; name: string; price: string; url: string }

/** Suggested services with a ready-written email. Staff send it from their own mail app, then record it here. */
export function OfferBox({ contactId, email, firstName, offers }: { contactId: string; email: string; firstName: string; offers: Offer[] }) {
  const [picked, setPicked] = useState(offers[0])
  const draft = (o: Offer) =>
    `Hi ${firstName},\n\nThank you for using Landlord Help. We can also arrange ${o.name} for your property. The price is ${o.price}, and we confirm it with you before anything is booked.\n\nYou can see what is included here:\n${o.url}\n\nReply to this email if you would like us to arrange it.\n\nLandlord Help\n\nIf you would rather not get emails like this, reply with "stop" and we will not send any more.`
  const [body, setBody] = useState(draft(offers[0]))
  const [copied, setCopied] = useState(false)
  const subject = `${picked.name} for your property`
  return (
    <div className="adm-offer">
      <div className="adm-pills" role="group" aria-label="Service to offer">
        {offers.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={o.id === picked.id}
            onClick={() => {
              setPicked(o)
              setBody(draft(o))
              setCopied(false)
            }}
          >
            {o.name} <span>{o.price}</span>
          </button>
        ))}
      </div>
      <label>
        Message
        <textarea className="input" rows={11} value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      <div className="adm-row">
        <a className="adm-btn adm-btn--main" href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>
          Open in email
        </a>
        <button
          type="button"
          className="adm-btn adm-btn--plain"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(body)
              setCopied(true)
            } catch {
              setCopied(false)
            }
          }}
        >
          {copied ? 'Copied' : 'Copy message'}
        </button>
        <form action={noteAction}>
          <input type="hidden" name="contactId" value={contactId} />
          <input type="hidden" name="note" value={`Offer sent: ${picked.name} (${picked.price})`} />
          <SubmitButton kind="plain">Record as sent</SubmitButton>
        </form>
      </div>
    </div>
  )
}
