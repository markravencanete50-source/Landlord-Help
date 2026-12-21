'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Field, FormStatus, ServiceChips, describedBy } from './formParts'
import { SERVICES } from '@/lib/services'
import { parseQuote, type FieldErrors } from '@/lib/validation'

const IDS = SERVICES.map((s) => s.id)

function initialServices(sp: URLSearchParams): string[] {
  const raw = sp.getAll('services').flatMap((v) => v.split(','))
  return Array.from(new Set(raw.filter((id) => IDS.includes(id))))
}

export function QuoteForm() {
  const sp = useSearchParams()
  const [services, setServices] = useState<string[]>(() => initialServices(sp))
  const [audience, setAudience] = useState<'agent' | 'landlord'>(sp.get('audience') === 'agent' ? 'agent' : 'landlord')
  const [values, setValues] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    postcode: (sp.get('postcode') || '').slice(0, 9),
    address: '',
    bedrooms: '',
    date: '',
    notes: '',
    website: '',
  })
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { ...values, services, audience, consent }
    const { errors: clientErrors } = parseQuote(payload, IDS)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length > 0) {
      setStatus('error')
      setMessage('Some details need another look.')
      return
    }
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors }
      if (res.ok && json.ok) {
        setStatus('ok')
        setMessage('Thank you. Your request has been sent. We will reply to confirm the price and a date.')
        return
      }
      setStatus('error')
      setErrors(json.errors ?? {})
      setMessage(
        json.message ||
          'We could not send this right now, please email or call us.',
      )
    } catch {
      setStatus('error')
      setMessage('We could not send this right now, please email or call us.')
    }
  }

  if (status === 'ok') {
    return <FormStatus status={status} message={message} errors={{}} />
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <ServiceChips
        selected={services}
        error={errors.services}
        onToggle={(id) => setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
      />

      <fieldset className="field">
        <legend>I am a</legend>
        <div className="radios">
          <label className="chip">
            <input type="radio" name="audience" checked={audience === 'landlord'} onChange={() => setAudience('landlord')} />
            <span>Private landlord</span>
          </label>
          <label className="chip">
            <input type="radio" name="audience" checked={audience === 'agent'} onChange={() => setAudience('agent')} />
            <span>Letting or estate agent</span>
          </label>
        </div>
      </fieldset>

      <div className="form-grid form-grid--2">
        <Field id="q-name" label="Your name" error={errors.name}>
          <input id="q-name" className="input" value={values.name} onChange={set('name')} autoComplete="name"
            aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('q-name', errors.name)} />
        </Field>
        {audience === 'agent' && (
          <Field id="q-company" label="Company or agency" error={errors.company}>
            <input id="q-company" className="input" value={values.company} onChange={set('company')} autoComplete="organization"
              aria-invalid={Boolean(errors.company)} aria-describedby={describedBy('q-company', errors.company)} />
          </Field>
        )}
        <Field id="q-email" label="Email" error={errors.email}>
          <input id="q-email" type="email" className="input" value={values.email} onChange={set('email')} autoComplete="email"
            aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('q-email', errors.email)} />
        </Field>
        <Field id="q-phone" label="Phone" error={errors.phone}>
          <input id="q-phone" type="tel" className="input" value={values.phone} onChange={set('phone')} autoComplete="tel"
            aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('q-phone', errors.phone)} />
        </Field>
        <Field id="q-postcode" label="Property postcode" error={errors.postcode}>
          <input id="q-postcode" className="input" value={values.postcode} onChange={set('postcode')} autoComplete="postal-code"
            placeholder="SW1A 1AA" maxLength={9}
            aria-invalid={Boolean(errors.postcode)} aria-describedby={describedBy('q-postcode', errors.postcode)} />
        </Field>
        <Field id="q-bedrooms" label="Bedrooms (optional)" error={errors.bedrooms}>
          <input id="q-bedrooms" inputMode="numeric" className="input" value={values.bedrooms} onChange={set('bedrooms')} maxLength={2}
            aria-invalid={Boolean(errors.bedrooms)} aria-describedby={describedBy('q-bedrooms', errors.bedrooms)} />
        </Field>
      </div>

      <Field id="q-address" label="Property address" error={errors.address} hint="House number or name, street and town.">
        <input id="q-address" className="input" value={values.address} onChange={set('address')} autoComplete="street-address"
          aria-invalid={Boolean(errors.address)} aria-describedby={describedBy('q-address', errors.address, 'x')} />
      </Field>

      <Field id="q-date" label="Preferred date (optional)" error={errors.date}>
        <input id="q-date" type="date" className="input" value={values.date} onChange={set('date')}
          aria-invalid={Boolean(errors.date)} aria-describedby={describedBy('q-date', errors.date)} />
      </Field>

      <Field id="q-notes" label="Notes (optional)" hint="Anything we should know, such as access, tenants in situ, or several properties.">
        <textarea id="q-notes" className="input" value={values.notes} onChange={set('notes')} maxLength={2000}
          aria-describedby="q-notes-hint" />
      </Field>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="q-website">Leave this field empty</label>
        <input id="q-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
      </div>

      <div className="field">
        <label className="consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-err' : undefined} />
          <span>
            I agree to Landlord Help contacting me about this request, as described in the{' '}
            <a href="/privacy">privacy policy</a>.
          </span>
        </label>
        {errors.consent && (
          <p className="err" id="consent-err" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <FormStatus status={status} message={message} errors={errors} />

      <div>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send quote request'}
        </button>
        <p className="small soft" style={{ marginTop: 12 }}>
          This is a request, not a payment. We confirm the price and date with you before anything is booked.
        </p>
      </div>
    </form>
  )
}
