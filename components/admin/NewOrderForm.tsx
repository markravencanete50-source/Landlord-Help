'use client'

import { useActionState, useTransition } from 'react'
import { newOrderAction } from '@/app/admin/actions'

type Customer = { name: string; email: string; phone: string; company: string; type: 'landlord' | 'agent' }
type Group = { name: string; services: { id: string; name: string; price: string }[] }

export function NewOrderForm({ customer, groups }: { customer?: Customer; groups: Group[] }) {
  const [error, action] = useActionState(newOrderAction, '')
  const [saving, start] = useTransition()
  return (
    // onSubmit rather than action: a form action clears every field when something is missing.
    <form
      className="adm-new"
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        start(() => action(data))
      }}
    >
      <section className="adm-box">
        <h2>Customer</h2>
        <div className="adm-form adm-form--2">
          <label>
            Name
            <input name="name" className="input" defaultValue={customer?.name} maxLength={120} required />
          </label>
          <label>
            Email
            <input name="email" type="email" className="input" defaultValue={customer?.email} readOnly={Boolean(customer)} required />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" className="input" defaultValue={customer?.phone} />
          </label>
          <label>
            They are a
            <select name="type" className="input" defaultValue={customer?.type ?? 'landlord'}>
              <option value="landlord">Landlord</option>
              <option value="agent">Letting or estate agent</option>
            </select>
          </label>
          <label>
            Company (optional)
            <input name="company" className="input" defaultValue={customer?.company} />
          </label>
          <label>
            Their reference (optional)
            <input name="reference" className="input" />
          </label>
        </div>
      </section>
      <section className="adm-box">
        <h2>Services</h2>
        <div className="adm-picks">
          {groups.map((g) => (
            <fieldset key={g.name}>
              <legend>{g.name}</legend>
              {g.services.map((s) => (
                <label key={s.id}>
                  <input type="checkbox" name="services" value={s.id} />
                  <span>{s.name}</span>
                  <small>{s.price}</small>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </section>
      <section className="adm-box">
        <h2>Property</h2>
        <div className="adm-form adm-form--2">
          <label>
            Address
            <input name="address" className="input" maxLength={200} required />
          </label>
          <label>
            Postcode
            <input name="postcode" className="input" maxLength={10} required />
          </label>
          <label>
            Bedrooms (optional)
            <input name="bedrooms" className="input" inputMode="numeric" maxLength={4} />
          </label>
          <label>
            Date they would like (optional)
            <input name="preferredDate" type="date" className="input" />
          </label>
          <label className="is-wide">
            Notes (optional)
            <textarea name="notes" className="input" rows={3} />
          </label>
        </div>
      </section>
      {error && (
        <p className="err" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="adm-btn adm-btn--main" disabled={saving}>
        {saving ? 'Saving...' : 'Save order'}
      </button>
    </form>
  )
}
