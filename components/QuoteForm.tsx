'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Field, MarketingChoice, FormStatus, ServiceChips, describedBy } from './formParts'
import { PriceQuestions } from './PriceQuestions'
import { QuoteSummary } from './QuoteSummary'
import { SEND_FAILED_MESSAGE } from '@/lib/config'
import { SERVICES } from '@/lib/services'
import { MAX_PROPERTIES, START_EARLY_ERROR, parseQuote, type FieldErrors } from '@/lib/validation'
import { setAudience, useAudience } from '@/lib/audience'
import { clearDraft, readDraft, saveDraft } from '@/lib/order-draft'
import { cardAllowed, needsBedrooms, priceOrder } from '@/lib/order-price'
import type { Options } from '@/lib/order-price'
import { formatGBP } from '@/lib/pricing'

const IDS = SERVICES.map((s) => s.id)

function initialServices(sp: URLSearchParams): string[] {
  const raw = sp.getAll('services').flatMap((v) => v.split(','))
  return Array.from(new Set(raw.filter((id) => IDS.includes(id))))
}

const STEPS = ['Services', 'Property', 'Your details'] as const

/** Which step shows a given validation error. */
function stepOf(key: string): number {
  if (key === 'services') return 0
  return key.startsWith('properties') ? 1 : 2
}

type PropRow = { key: number; postcode: string; address: string; bedrooms: string; options: Options }
type Draft = { services: string[]; props: PropRow[]; values: Record<string, string>; consent: boolean; marketing: boolean; orderId: string }

export function QuoteForm() {
  const sp = useSearchParams()
  // Only after coming back from the payment page without paying.
  const cancelled = sp.get('cancelled') === '1'
  const [draft] = useState(() => (cancelled ? readDraft<Draft>() : null))
  const [orderId, setOrderId] = useState(draft?.orderId ?? '')
  const [services, setServices] = useState<string[]>(() => draft?.services ?? initialServices(sp))
  // The site-wide choice (also set by the switch in the header areas) drives the form mode.
  const audience = useAudience()
  const queryAudience = sp.get('audience')
  useEffect(() => {
    if (queryAudience === 'agent' || queryAudience === 'landlord') setAudience(queryAudience)
  }, [queryAudience])
  // Someone who arrives having picked a service goes straight to the property step.
  const [step, setStep] = useState(() => (draft ? 2 : initialServices(sp).length > 0 ? 1 : 0))
  const headingRef = useRef<HTMLHeadingElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)
  const goTo = (n: number) => {
    moved.current = true
    setStep(n)
  }
  const goBack = (n: number) => {
    setStatus('idle')
    setMessage('')
    goTo(n)
  }
  // Move focus (and the view) to the new step, but never on first load.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [step])
  const [nextKey, setNextKey] = useState(() => 1 + Math.max(0, ...(draft?.props ?? []).map((p) => p.key)))
  const [props, setProps] = useState<PropRow[]>(
    () => draft?.props ?? [{ key: 0, postcode: (sp.get('postcode') || '').slice(0, 9), address: '', bedrooms: '', options: {} }],
  )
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
    ...draft?.values,
  })
  const [consent, setConsent] = useState(draft?.consent ?? false)
  const [marketing, setMarketing] = useState(draft?.marketing ?? false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>(draft ? 'error' : 'idle')
  const [message, setMessage] = useState(draft ? 'Your card payment was not finished and nothing was charged. Try again, or send it as a request.' : '')

  const [card, setCard] = useState({ card: false, test: false })
  const [byCard, setByCard] = useState(true)
  const [startEarly, setStartEarly] = useState(false)
  useEffect(() => {
    fetch('/api/payments')
      .then((r) => r.json())
      .then((c) => setCard({ card: c.card === true, test: c.test === true }))
      .catch(() => {}) // They can still send a request.
    // The browser's Back button can bring this page back exactly as it was left, half way through sending.
    const back = (e: PageTransitionEvent) => e.persisted && setStatus('idle')
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])
  const shown = audience === 'agent' ? props : props.slice(0, 1)
  const price = priceOrder(services, shown)
  const canPay = card.card && cardAllowed(services) && price.total > 0 && price.onRequest.length === 0
  const paying = canPay && byCard

  // A message disappears as soon as its field is edited; it is checked again on the next submit.
  const clearError = (key: string) =>
    setErrors((errs) => Object.fromEntries(Object.entries(errs).filter(([k]) => k !== key)))
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    clearError(k)
  }

  const setProp = (key: number, k: 'postcode' | 'address' | 'bedrooms') => (e: React.ChangeEvent<HTMLInputElement>) => {
    setProps((rows) => rows.map((r) => (r.key === key ? { ...r, [k]: e.target.value } : r)))
    clearError(`properties.${props.findIndex((r) => r.key === key)}.${k}`)
  }
  const setOption = (key: number) => (k: string, n: number) =>
    setProps((rows) => rows.map((r) => (r.key === key ? { ...r, options: { ...r.options, [k]: n } } : r)))
  const addProperty = () => {
    setProps((rows) =>
      rows.length >= MAX_PROPERTIES ? rows : [...rows, { key: nextKey, postcode: '', address: '', bedrooms: '', options: {} }],
    )
    setNextKey((n) => n + 1)
  }
  const removeProperty = (key: number) => {
    setProps((rows) => (rows.length > 1 ? rows.filter((r) => r.key !== key) : rows))
    // Messages are numbered by position, so they no longer line up once a property goes.
    setErrors({})
  }

  function showErrors(errs: FieldErrors) {
    setStatus('error')
    const first = Math.min(...Object.keys(errs).map(stepOf))
    if (first !== step) goTo(first)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      ...values,
      properties: shown.map(({ postcode, address, bedrooms, options }) => ({ postcode, address, bedrooms, options })),
      services,
      audience,
      consent,
      marketing,
      ...(orderId ? { retry: orderId } : {}),
      ...(paying ? { pay: true, expectedTotal: price.total, startEarly } : {}),
    }
    const { errors: clientErrors } = parseQuote(payload, IDS)
    const last = STEPS.length - 1
    if (step < last) {
      const here = Object.fromEntries(Object.entries(clientErrors).filter(([k]) => stepOf(k) === step))
      setErrors(here)
      setStatus('idle')
      if (Object.keys(here).length === 0) goTo(step + 1)
      return
    }
    if (paying && audience === 'landlord' && !startEarly) clientErrors.startEarly = START_EARLY_ERROR
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors)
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
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors; payUrl?: string; orderId?: string }
      if (paying && res.ok && json.payUrl) {
        // Coming back from Stripe, by its link or the Back button, finds the form filled in and the same order.
        saveDraft({ services, props, values, consent, marketing, orderId: json.orderId ?? '' } satisfies Draft)
        setOrderId(json.orderId ?? '')
        window.history.replaceState(null, '', '/quote?cancelled=1')
        window.location.assign(json.payUrl)
        return
      }
      if (!paying && res.ok && json.ok) {
        clearDraft()
        setStatus('ok')
        return
      }
      setErrors(json.errors ?? {})
      if (json.errors && Object.keys(json.errors).length > 0) showErrors(json.errors)
      else setStatus('error')
      setMessage(json.message || SEND_FAILED_MESSAGE)
    } catch {
      setStatus('error')
      setMessage(SEND_FAILED_MESSAGE)
    }
  }

  useEffect(() => {
    if (status === 'ok') doneRef.current?.focus()
  }, [status])

  const today = new Date().toLocaleDateString('en-CA')

  if (status === 'ok') {
    return (
      <div className="quote-done" role="status" tabIndex={-1} ref={doneRef}>
        <h2>Your request has been sent</h2>
        <p>
          We will reply to {values.email} to confirm the exact price and a date. Nothing is booked or charged until you
          agree.
        </p>
        <div className="btn-row">
          <Link href="/services" className="btn">
            Back to services
          </Link>
          <Link href="/guides" className="btn btn--outline">
            Read the guides
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="quote">
      <form className="form" onSubmit={onSubmit} noValidate>
        <ol className="steps">
          {STEPS.map((name, i) => (
            <li key={name} aria-current={i === step ? 'step' : undefined} className={i < step ? 'is-done' : undefined}>
              {i < step ? (
                <button type="button" onClick={() => goBack(i)} disabled={status === 'sending'}>
                  {name}
                </button>
              ) : (
                <span>{name}</span>
              )}
            </li>
          ))}
        </ol>
        <h2 className="form__title" tabIndex={-1} ref={headingRef}>
          {
            [
              'What do you need?',
              audience === 'agent' ? 'Which properties?' : 'Which property?',
              'Your details',
            ][step]
          }
        </h2>

        {step === 0 && (
          <>
            <fieldset className="field">
              <legend>I am a</legend>
              <div className="radios">
                <label className="chip">
                  <input
                    type="radio"
                    name="audience"
                    checked={audience === 'landlord'}
                    onChange={() => setAudience('landlord')}
                  />
                  <span>Private landlord</span>
                </label>
                <label className="chip">
                  <input
                    type="radio"
                    name="audience"
                    checked={audience === 'agent'}
                    onChange={() => setAudience('agent')}
                  />
                  <span>Letting or estate agent</span>
                </label>
              </div>
            </fieldset>
            <ServiceChips
              selected={services}
              error={errors.services}
              onToggle={(id) => {
                setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
                clearError('services')
              }}
            />
          </>
        )}

        {step === 1 && (
          <>
            {shown.map((p, i) => {
              const ek = (f: string) => errors[`properties.${i}.${f}`]
              const pid = `q-p${p.key}`
              return (
                <div
                  key={p.key}
                  className={audience === 'agent' ? 'prop-block' : 'form-grid'}
                  role={audience === 'agent' ? 'group' : undefined}
                  aria-label={audience === 'agent' ? `Property ${i + 1}` : undefined}
                >
                  {audience === 'agent' && (
                    <div className="prop-block__head">
                      <h3>Property {i + 1}</h3>
                      {props.length > 1 && (
                        <button
                          type="button"
                          className="linkbtn"
                          onClick={() => removeProperty(p.key)}
                          aria-label={`Remove property ${i + 1}`}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  )}
                  <div className="form-grid form-grid--2">
                    <Field id={`${pid}-postcode`} label="Property postcode" error={ek('postcode')}>
                      <input
                        id={`${pid}-postcode`}
                        className="input"
                        value={p.postcode}
                        onChange={setProp(p.key, 'postcode')}
                        autoComplete={i === 0 ? 'postal-code' : 'off'}
                        placeholder="SW1A 1AA"
                        maxLength={9}
                        aria-invalid={Boolean(ek('postcode'))}
                        aria-describedby={describedBy(`${pid}-postcode`, ek('postcode'))}
                      />
                    </Field>
                    <Field id={`${pid}-bedrooms`} label={needsBedrooms(services) ? 'Bedrooms' : 'Bedrooms (optional)'} error={ek('bedrooms')}>
                      <input
                        id={`${pid}-bedrooms`}
                        inputMode="numeric"
                        className="input"
                        value={p.bedrooms}
                        onChange={setProp(p.key, 'bedrooms')}
                        maxLength={2}
                        aria-invalid={Boolean(ek('bedrooms'))}
                        aria-describedby={describedBy(`${pid}-bedrooms`, ek('bedrooms'))}
                      />
                    </Field>
                  </div>
                  <Field
                    id={`${pid}-address`}
                    label="Property address"
                    error={ek('address')}
                    hint="House number or name, street and town."
                  >
                    <input
                      id={`${pid}-address`}
                      className="input"
                      value={p.address}
                      onChange={setProp(p.key, 'address')}
                      autoComplete={i === 0 ? 'street-address' : 'off'}
                      aria-invalid={Boolean(ek('address'))}
                      aria-describedby={describedBy(`${pid}-address`, ek('address'), 'x')}
                    />
                  </Field>
                  <PriceQuestions id={pid} services={services} options={p.options} onChange={setOption(p.key)} />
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
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={addProperty}
                  disabled={props.length >= MAX_PROPERTIES}
                >
                  Add another property
                </button>
                <p className="hint-line">
                  {props.length} of {MAX_PROPERTIES} properties.
                </p>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <div className="form-grid form-grid--2">
              <Field id="q-name" label="Your name" error={errors.name}>
                <input
                  id="q-name"
                  className="input"
                  value={values.name}
                  onChange={set('name')}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy('q-name', errors.name)}
                />
              </Field>
              <Field id="q-email" label="Email" error={errors.email}>
                <input
                  id="q-email"
                  type="email"
                  className="input"
                  value={values.email}
                  onChange={set('email')}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('q-email', errors.email)}
                />
              </Field>
              <Field id="q-phone" label="Phone" error={errors.phone}>
                <input
                  id="q-phone"
                  type="tel"
                  className="input"
                  value={values.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy('q-phone', errors.phone)}
                />
              </Field>
            </div>

            {audience === 'agent' && (
              <div className="form-grid form-grid--2">
                <Field id="q-company" label="Company name" error={errors.company}>
                  <input
                    id="q-company"
                    className="input"
                    value={values.company}
                    onChange={set('company')}
                    autoComplete="organization"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={describedBy('q-company', errors.company)}
                  />
                </Field>
                <Field id="q-branch" label="Branch (optional)">
                  <input
                    id="q-branch"
                    className="input"
                    value={values.branch}
                    onChange={set('branch')}
                    maxLength={120}
                  />
                </Field>
                <Field id="q-reference" label="Your reference (optional)" hint="Your landlord or client reference.">
                  <input
                    id="q-reference"
                    className="input"
                    value={values.reference}
                    onChange={set('reference')}
                    maxLength={120}
                    aria-describedby="q-reference-hint"
                  />
                </Field>
              </div>
            )}

            <Field id="q-date" label="Preferred date (optional)" error={errors.date}>
              <input
                id="q-date"
                type="date"
                min={today}
                className="input"
                value={values.date}
                onChange={set('date')}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={describedBy('q-date', errors.date)}
              />
            </Field>

            <Field
              id="q-notes"
              label="Notes (optional)"
              hint={
                audience === 'agent'
                  ? 'Anything we should know, such as access, tenants in situ or keys held at your branch.'
                  : 'Anything we should know, such as access or tenants in situ.'
              }
            >
              <textarea
                id="q-notes"
                className="input"
                value={values.notes}
                onChange={set('notes')}
                maxLength={2000}
                aria-describedby="q-notes-hint"
              />
            </Field>

            {/* Honeypot: hidden from people, filled by bots. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="q-website">Leave this field empty</label>
              <input id="q-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </div>

            <div className="field">
              <label className="consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked)
                    clearError('consent')
                  }}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'consent-err' : undefined}
                />
                <span>
                  I agree to Landlord Help contacting me about this request, as described in the{' '}
                  <Link href="/privacy" target="_blank">
                    privacy policy
                  </Link>
                  .
                </span>
              </label>
              {errors.consent && (
                <p className="err" id="consent-err" role="alert">
                  {errors.consent}
                </p>
              )}
            </div>
          </>
        )}

        {step === 2 && <MarketingChoice checked={marketing} onChange={setMarketing} />}
        {step === 2 && canPay && (
          <fieldset className="field">
            <legend>How would you like to go ahead?</legend>
            <div className="radios payways">
              <label className="chip">
                <input type="radio" name="payway" checked={byCard} onChange={() => setByCard(true)} />
                <span>
                  <strong>Pay {formatGBP(price.total)} by card</strong>
                  <small>On Stripe&rsquo;s secure page. We then confirm the date with you.</small>
                </span>
              </label>
              <label className="chip">
                <input type="radio" name="payway" checked={!byCard} onChange={() => setByCard(false)} />
                <span>
                  <strong>Send a request first</strong>
                  <small>We confirm the price and date. Nothing to pay now.</small>
                </span>
              </label>
            </div>
            {card.test && <p className="hint-line">Test mode, only you can see this. Use card 4242 4242 4242 4242 with any future date. No money moves.</p>}
          </fieldset>
        )}
        {step === 2 && paying && audience === 'landlord' && (
          <div className="field">
            <label className="consent">
              <input
                type="checkbox"
                checked={startEarly}
                onChange={(e) => {
                  setStartEarly(e.target.checked)
                  clearError('startEarly')
                }}
                aria-invalid={Boolean(errors.startEarly)}
                aria-describedby={errors.startEarly ? 'start-err' : undefined}
              />
              <span>
                Please do the work on the date we agree, even if that is within my{' '}
                <Link href="/terms#cancel" target="_blank">
                  14 day right to cancel
                </Link>
                . I understand I lose that right once the work is finished.
              </span>
            </label>
            {errors.startEarly && (
              <p className="err" id="start-err" role="alert">
                {errors.startEarly}
              </p>
            )}
          </div>
        )}
        <FormStatus status={status} message={message} errors={errors} />

        <div className="form__nav">
          {step > 0 && (
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => goBack(step - 1)}
              disabled={status === 'sending'}
            >
              Back
            </button>
          )}
          <button type="submit" className="btn" disabled={status === 'sending'}>
            {step < STEPS.length - 1 ? 'Continue' : status === 'sending' ? (paying ? 'Opening payment...' : 'Sending...') : paying ? `Pay ${formatGBP(price.total)}` : 'Send request'}
          </button>
        </div>
        {step === STEPS.length - 1 && (
          <p className="hint-line">
            {paying ? (
              <>
                By paying you agree to the{' '}
                <Link href="/terms" target="_blank">
                  terms
                </Link>
                . Your card details go to Stripe and never reach this website.
              </>
            ) : (
              'This is a request, not a payment. We confirm the price and date with you before anything is booked.'
            )}
          </p>
        )}
      </form>
      <QuoteSummary services={services} properties={shown.length} price={price} />
    </div>
  )
}
