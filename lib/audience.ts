'use client'

import { useSyncExternalStore } from 'react'
import type { Audience } from './pricing'

const KEY = 'lh-audience'
const listeners = new Set<() => void>()

function read(): Audience {
  try {
    return window.localStorage.getItem(KEY) === 'agent' ? 'agent' : 'landlord'
  } catch {
    return 'landlord'
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener('storage', cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', cb)
  }
}

export function setAudience(a: Audience) {
  document.documentElement.setAttribute('data-audience', a)
  try {
    window.localStorage.setItem(KEY, a)
  } catch {
    /* storage unavailable: the choice just lasts until reload */
  }
  listeners.forEach((l) => l())
}

/** Landlord or agent view of prices. Remembered in localStorage; defaults to landlord. */
export function useAudience(): Audience {
  return useSyncExternalStore(subscribe, read, () => 'landlord')
}
