'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { CATEGORIES, SERVICES, headlinePrice, servicesIn } from '@/lib/services'
import type { Service } from '@/lib/services'
import type { FieldErrors } from '@/lib/validation'

export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <span className="hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {children}
      {error && (
        <p className="err" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function describedBy(id: string, error?: string, hint?: string) {
  return [hint ? `${id}-hint` : '', error ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined
}

function Chip({ s, checked, onToggle }: { s: Service; checked: boolean; onToggle: (id: string) => void }) {
  return (
    <label className="chip">
      <input type="checkbox" checked={checked} onChange={() => onToggle(s.id)} />
      <span>{s.short}</span>
      <span className="p">{headlinePrice(s)}</span>
    </label>
  )
}

/** Service tick boxes. Starts with the popular services (plus anything already chosen) and expands to all of them. */
export function ServiceChips({
  selected,
  onToggle,
  error,
  legend = 'Services',
}: {
  selected: string[]
  onToggle: (id: string) => void
  error?: string
  legend?: string
}) {
  const [all, setAll] = useState(false)
  // Fixed when the list first shows, so ticking a box never moves the others.
  const [initial] = useState(selected)
  const short = SERVICES.filter((s) => s.popular || initial.includes(s.id))
  const hiddenChosen = all ? 0 : selected.filter((id) => !short.some((s) => s.id === id)).length
  return (
    <fieldset className="field" aria-describedby={error ? 'services-err' : undefined}>
      <legend>{legend}</legend>
      <span className="hint">Choose one or more.</span>
      {all ? (
        CATEGORIES.map((c) => (
          <div key={c.id} className="chip-group">
            <p>{c.short}</p>
            <div className="chips">
              {servicesIn(c.id).map((s) => (
                <Chip key={s.id} s={s} checked={selected.includes(s.id)} onToggle={onToggle} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="chips">
          {short.map((s) => (
            <Chip key={s.id} s={s} checked={selected.includes(s.id)} onToggle={onToggle} />
          ))}
        </div>
      )}
      <button type="button" className="linkbtn" aria-expanded={all} onClick={() => setAll((v) => !v)}>
        {all ? 'Show popular services only' : `Show all ${SERVICES.length} services`}
        {hiddenChosen > 0 ? ` (${hiddenChosen} more chosen)` : ''}
      </button>
      {error && (
        <p className="err" id="services-err" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export function FormStatus({
  status,
  message,
  errors,
}: {
  status: 'idle' | 'sending' | 'ok' | 'error'
  message: string
  errors: FieldErrors
}) {
  if (status === 'ok') {
    return (
      <p className="alert alert--ok" role="status">
        {message}
      </p>
    )
  }
  if (status === 'error') {
    return (
      <p className="alert alert--error" role="alert">
        {message}
        {Object.keys(errors).length > 0 ? ' Fix the marked fields and send again.' : ''}
      </p>
    )
  }
  return null
}

/** Separate, unticked permission for reminders and offers. Never required, and never bundled with the main consent. */
export function MarketingChoice({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="field">
      <label className="consent">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span>Email me when my certificates are due, and about other landlord services (optional). I can stop these at any time.</span>
      </label>
    </div>
  )
}
