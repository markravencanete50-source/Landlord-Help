'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { searchServices } from '@/lib/search'
import { headlinePrice, servicePath } from '@/lib/services'

/** Type a need, get the service. Arrow keys and Enter work; without a match it offers a person instead of a dead end. */
export function ServiceSearch() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(false)
  const found = searchServices(query).slice(0, 6)
  const show = open && query.trim().length > 1

  return (
    <form
      className="find"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        if (found[at]) router.push(servicePath(found[at]))
        else router.push(query.trim() ? '/contact' : '/services')
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <label htmlFor="find">What do you need?</label>
      <div className="find__row">
        <input
          id="find"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Boiler, EPC, deposit"
          value={query}
          role="combobox"
          aria-expanded={show}
          aria-controls="find-list"
          aria-autocomplete="list"
          aria-activedescendant={show && found[at] ? `find-${found[at].id}` : undefined}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value)
            setAt(0)
            setOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && found.length) {
              e.preventDefault()
              setAt((n) => (n + 1) % found.length)
            } else if (e.key === 'ArrowUp' && found.length) {
              e.preventDefault()
              setAt((n) => (n - 1 + found.length) % found.length)
            } else if (e.key === 'Escape') setOpen(false)
          }}
        />
        <button type="submit" className="btn btn--sun">
          Find it
        </button>
      </div>
      {show && (
        <div className="find__list">
          <ul id="find-list" role="listbox" aria-label="Matching services">
            {found.map((s, i) => (
              <li key={s.id} id={`find-${s.id}`} role="option" aria-selected={i === at}>
                <Link href={servicePath(s)} tabIndex={-1} onMouseEnter={() => setAt(i)}>
                  <span>{s.name}</span>
                  <strong>{headlinePrice(s)}</strong>
                </Link>
              </li>
            ))}
          </ul>
          {found.length === 0 && (
            <p>
              Nothing matches that. <Link href="/contact">Tell us what you need</Link>
            </p>
          )}
        </div>
      )}
    </form>
  )
}
