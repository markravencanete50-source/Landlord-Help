'use client'

import type { ReactNode } from 'react'
import { CATEGORIES, servicesIn } from '@/lib/services'
import { headlinePrice } from '@/lib/services'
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

export function ServiceChips({
  selected,
  onToggle,
  error,
  legend = 'Services',
  audience = 'landlord',
}: {
  selected: string[]
  onToggle: (id: string) => void
  error?: string
  legend?: string
  audience?: 'landlord' | 'agent'
}) {
  return (
    <fieldset className="field" aria-describedby={error ? 'services-err' : undefined}>
      <legend>{legend}</legend>
      <span className="hint">Choose one or more.</span>
      {CATEGORIES.map((c) => (
        <div key={c.id} style={{ marginTop: 14 }}>
          <p className="small soft" style={{ margin: 0, fontWeight: 600 }}>
            {c.short}
          </p>
          <div className="chips">
            {servicesIn(c.id).map((s) => (
              <label key={s.id} className="chip">
                <input type="checkbox" checked={selected.includes(s.id)} onChange={() => onToggle(s.id)} />
                <span>{s.short}</span>
                <span className="p">{headlinePrice(s, audience)}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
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
        {Object.keys(errors).length > 0 ? ' Fix the fields marked below and send again.' : ''}
      </p>
    )
  }
  return null
}
