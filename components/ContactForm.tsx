'use client'

import { useState } from 'react'
import { SEND_FAILED_MESSAGE } from '@/lib/config'
import { Field, MarketingChoice, FormStatus, describedBy } from './formParts'
import { isEmail, type FieldErrors } from '@/lib/validation'

export function ContactForm() {
  const [v, setV] = useState({ name: '', email: '', message: '', website: '' })
  const [consent, setConsent] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((x) => ({ ...x, [k]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (v.name.trim().length < 2) errs.name = 'Enter your name.'
    if (!isEmail(v.email)) errs.email = 'Enter a valid email address.'
    if (v.message.trim().length < 5) errs.message = 'Write a short message.'
    if (!consent) errs.consent = 'Please tick to agree before sending.'
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('error')
      setMessage('Some details need another look.')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, consent, marketing }),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors }
      if (res.ok && json.ok) {
        setStatus('ok')
        setMessage('Thank you. Your message has been sent. We will reply as soon as we can.')
        return
      }
      setStatus('error')
      setErrors(json.errors ?? {})
      setMessage(json.message || SEND_FAILED_MESSAGE)
    } catch {
      setStatus('error')
      setMessage(SEND_FAILED_MESSAGE)
    }
  }

  if (status === 'ok') return <FormStatus status={status} message={message} errors={{}} />

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field id="c-name" label="Your name" error={errors.name}>
        <input id="c-name" className="input" value={v.name} onChange={set('name')} autoComplete="name"
          aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('c-name', errors.name)} />
      </Field>
      <Field id="c-email" label="Email" error={errors.email}>
        <input id="c-email" type="email" className="input" value={v.email} onChange={set('email')} autoComplete="email"
          aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('c-email', errors.email)} />
      </Field>
      <Field id="c-message" label="Message" error={errors.message}>
        <textarea id="c-message" className="input" value={v.message} onChange={set('message')} maxLength={4000}
          aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('c-message', errors.message)} />
      </Field>
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-website">Leave this field empty</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
      </div>
      <div className="field">
        <label className="consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'cconsent-err' : undefined} />
          <span>
            I agree to Landlord Help using these details to reply to me, as described in the{' '}
            <a href="/privacy">privacy policy</a>.
          </span>
        </label>
        {errors.consent && <p className="err" id="cconsent-err" role="alert">{errors.consent}</p>}
      </div>
      <MarketingChoice checked={marketing} onChange={setMarketing} />
      <FormStatus status={status} message={message} errors={errors} />
      <div>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
