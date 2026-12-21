'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Field, FormStatus, ServiceChips, describedBy } from './formParts'
import { SERVICES } from '@/lib/services'
import { MAX_PROPERTIES, parseQuote, type FieldErrors } from '@/lib/validation'
import { setAudience, useAudience } from '@/lib/audience'

const IDS = SERVICES.map((s) => s.id)

function initialServices(sp: URLSearchParams): string[] {
  const raw = sp.getAll('services').flatMap((v) => v.split(','))
  return Array.from(new Set(raw.filter((id) => IDS.includes(id))))
}

type PropRow = { key: number; postcode: string; address: string; bedrooms: string }

export function QuoteForm() {
  const sp = useSearchParams()
  const [services, setServices] = useState<string[]>(() => initialServices(sp))
  // The site-wide choice (also set by the switch in the header areas) drives the form mode.
  const audience = useAudience()
  const queryAudience = sp.get('audience')
  useEffect(() => {
    if (queryAudience === 'agent' || queryAudience === 'landlord') setAudience(queryAudience)
  }, [queryAudience])
  const [nextKey, setNextKey] = useState(1)
  const [props, setProps] = useState<PropRow[]>([
    { key: 0, postcode: (sp.get('postcode') || '').slice(0, 9), address: '', bedrooms: '' },
  ])
  const [values, setValues] = useState({
    name: '',
    company: '',
    branch: '',
    reference: '',
    email: '',
    phone: '',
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

  const setProp = (key: number, k: 'postcode' | 'address' | 'bedrooms') => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProps((rows) => rows.map((r) => (r.key === key ? { ...r, [k]: e.target.value } : r)))
  const addProperty = () => {
    setProps((rows) => (rows.length >= MAX_PROPERTIES ? rows : [...rows, { key: nextKey, postcode: '', address: '', bedrooms: '' }]))
    setNextKey((n) => n + 1)
  }
  const removeProperty = (key: number) => setProps((rows) => (rows.length > 1 ? rows.filter((r) => r.key !== key) : rows))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const shown = audience === 'agent' ? props : props.slice(0, 1)
    const payload = {
      ...values,
      properties: shown.map(({ postcode, address, bedrooms }) => ({ postcode, address, bedrooms })),
      services,
      audience,
      consent,
    }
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
        audience={audience}
        selected={services}
        error={errors.services}
        onToggle={(id) => setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
      />

      <fieldset className="field">
        <legend>I am a</legend>
        <span className="hint">{audience === 'agent' ? 'Trade quote: add your agency details and up to 10 properties.' : 'One property per request, with the landlord price.'}</span>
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
        <Field id="q-email" label="Email" error={errors.email}>
          <input id="q-email" type="email" className="input" value={values.email} onChange={set('email')} autoComplete="email"
            aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('q-email', errors.email)} />
        </Field>
        <Field id="q-phone" label="Phone" error={errors.phone}>
          <input id="q-phone" type="tel" className="input" value={values.phone} onChange={set('phone')} autoComplete="tel"
            aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('q-phone', errors.phone)} />
        </Field>
      </div>

      {audience === 'agent' && (
        <div className="form-grid form-grid--2">
          <Field id="q-company" label="Company name" error={errors.company}>
            <input id="q-company" className="input" value={values.company} onChange={set('company')} autoComplete="organization"
              aria-invalid={Boolean(errors.company)} aria-describedby={describedBy('q-company', errors.company)} />
          </Field>
          <Field id="q-branch" label="Branch (optional)">
            <input id="q-branch" className="input" value={values.branch} onChange={set('branch')} maxLength={120} />
          </Field>
          <Field id="q-reference" label="Your reference (optional)" hint="Your landlord or client reference.">
            <input id="q-reference" className="input" value={values.reference} onChange={set('reference')} maxLength={120}
              aria-describedby="q-reference-hint" />
          </Field>
        </div>
      )}

      {(audience === 'agent' ? props : props.slice(0, 1)).map((p, i) => {
        const ek = (f: string) => errors[`properties.${i}.${f}`]
        const pid = `q-p${p.key}`
        return (
          <div key={p.key} className={audience === 'agent' ? 'prop-block' : undefined} role={audience === 'agent' ? 'group' : undefined}
            aria-label={audience === 'agent' ? `Property ${i + 1}` : undefined}>
            {audience === 'agent' && (
              <div className="prop-block__head">
                <h3>Property {i + 1}</h3>
                {props.length > 1 && (
                  <button type="button" className="linkbtn" onClick={() => removeProperty(p.key)} aria-label={`Remove property ${i + 1}`}>
                    Remove
                  </button>
                )}
              </div>
            )}
            <div className="form-grid form-grid--2">
              <Field id={`${pid}-postcode`} label="Property postcode" error={ek('postcode')}>
                <input id={`${pid}-postcode`} className="input" value={p.postcode} onChange={setProp(p.key, 'postcode')} autoComplete={i === 0 ? 'postal-code' : 'off'}
                  placeholder="SW1A 1AA" maxLength={9}
                  aria-invalid={Boolean(ek('postcode'))} aria-describedby={describedBy(`${pid}-postcode`, ek('postcode'))} />
              </Field>
              <Field id={`${pid}-bedrooms`} label="Bedrooms (optional)" error={ek('bedrooms')}>
                <input id={`${pid}-bedrooms`} inputMode="numeric" className="input" value={p.bedrooms} onChange={setProp(p.key, 'bedrooms')} maxLength={2}
                  aria-invalid={Boolean(ek('bedrooms'))} aria-describedby={describedBy(`${pid}-bedrooms`, ek('bedrooms'))} />
              </Field>
            </div>
            <Field id={`${pid}-address`} label="Property address" error={ek('address')} hint="House number or name, street and town.">
              <input id={`${pid}-address`} className="input" value={p.address} onChange={setProp(p.key, 'address')} autoComplete={i === 0 ? 'street-address' : 'off'}
                aria-invalid={Boolean(ek('address'))} aria-describedby={describedBy(`${pid}-address`, ek('address'), 'x')} />
            </Field>
          </div>
        )
      })}
      {errors.properties && (
        <p className="err" role="alert">
          {errors.properties}
        </p>
      )}
      {audience === 'agent' && (
        <div>
          <button type="button" className="btn btn--outline" onClick={addProperty} disabled={props.length >= MAX_PROPERTIES}>
            Add another property
          </button>
          <p className="small soft" style={{ marginTop: 8 }}>
            {props.length} of {MAX_PROPERTIES} properties.
          </p>
        </div>
      )}

      <Field id="q-date" label="Preferred date (optional)" error={errors.date}>
        <input id="q-date" type="date" className="input" value={values.date} onChange={set('date')}
          aria-invalid={Boolean(errors.date)} aria-describedby={describedBy('q-date', errors.date)} />
      </Field>

      <Field id="q-notes" label="Notes (optional)" hint={audience === 'agent' ? 'Anything we should know, such as access, tenants in situ or keys held at your branch.' : 'Anything we should know, such as access or tenants in situ.'}>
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
          {status === 'sending' ? 'Sending...' : audience === 'agent' ? 'Send trade quote request' : 'Send quote request'}
        </button>
        <p className="small soft" style={{ marginTop: 12 }}>
          This is a request, not a payment. We confirm the price and date with you before anything is booked.
        </p>
      </div>
    </form>
  )
}
