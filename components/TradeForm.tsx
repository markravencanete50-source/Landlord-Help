'use client'

import { useState } from 'react'
import { SEND_FAILED_MESSAGE } from '@/lib/config'
import { Field, MarketingChoice, FormStatus, ServiceChips, describedBy } from './formParts'
import { SERVICES } from '@/lib/services'
import { parseTrade, type FieldErrors } from '@/lib/validation'

const IDS = SERVICES.map((s) => s.id)

export function TradeForm() {
  const [services, setServices] = useState<string[]>([])
  const [values, setValues] = useState({
    company: '', name: '', email: '', phone: '', properties: '', branches: '', notes: '', website: '',
  })
  const [consent, setConsent] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { ...values, services, consent, marketing }
    const { errors: clientErrors } = parseTrade(payload, IDS)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length > 0) {
      setStatus('error')
      setMessage('Some details need another look.')
      return
    }
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch('/api/trade-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors }
      if (res.ok && json.ok) {
        setStatus('ok')
        setMessage('Thank you. Your trade account request has been sent. We will be in touch to set it up.')
        return
      }
      setStatus('error')
      setErrors(json.errors ?? {})
      setMessage(
        json.message ||
          SEND_FAILED_MESSAGE,
      )
    } catch {
      setStatus('error')
      setMessage(SEND_FAILED_MESSAGE)
    }
  }

  if (status === 'ok') {
    return <FormStatus status={status} message={message} errors={{}} />
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-grid form-grid--2">
        <Field id="t-company" label="Company or agency" error={errors.company}>
          <input id="t-company" className="input" value={values.company} onChange={set('company')} autoComplete="organization"
            aria-invalid={Boolean(errors.company)} aria-describedby={describedBy('t-company', errors.company)} />
        </Field>
        <Field id="t-name" label="Contact name" error={errors.name}>
          <input id="t-name" className="input" value={values.name} onChange={set('name')} autoComplete="name"
            aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('t-name', errors.name)} />
        </Field>
        <Field id="t-email" label="Email" error={errors.email}>
          <input id="t-email" type="email" className="input" value={values.email} onChange={set('email')} autoComplete="email"
            aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('t-email', errors.email)} />
        </Field>
        <Field id="t-phone" label="Phone" error={errors.phone}>
          <input id="t-phone" type="tel" className="input" value={values.phone} onChange={set('phone')} autoComplete="tel"
            aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('t-phone', errors.phone)} />
        </Field>
        <Field id="t-properties" label="Properties you manage" error={errors.properties}>
          <input id="t-properties" inputMode="numeric" className="input" value={values.properties} onChange={set('properties')} maxLength={5}
            aria-invalid={Boolean(errors.properties)} aria-describedby={describedBy('t-properties', errors.properties)} />
        </Field>
        <Field id="t-branches" label="Number of branches" error={errors.branches}>
          <input id="t-branches" inputMode="numeric" className="input" value={values.branches} onChange={set('branches')} maxLength={3}
            aria-invalid={Boolean(errors.branches)} aria-describedby={describedBy('t-branches', errors.branches)} />
        </Field>
      </div>

      <ServiceChips
        legend="Services you want to outsource"
        selected={services}
        error={errors.services}
        onToggle={(id) => setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
      />

      <Field id="t-notes" label="Anything else (optional)">
        <textarea id="t-notes" className="input" value={values.notes} onChange={set('notes')} maxLength={2000} />
      </Field>

      <div className="hp" aria-hidden="true">
        <label htmlFor="t-website">Leave this field empty</label>
        <input id="t-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      <div className="field">
        <label className="consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'tconsent-err' : undefined} />
          <span>
            I agree to Landlord Help contacting me about a trade account, as described in the{' '}
            <a href="/privacy">privacy policy</a>.
          </span>
        </label>
        {errors.consent && (
          <p className="err" id="tconsent-err" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <MarketingChoice checked={marketing} onChange={setMarketing} />
      <FormStatus status={status} message={message} errors={errors} />

      <div>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Request a trade account'}
        </button>
      </div>
    </form>
  )
}
