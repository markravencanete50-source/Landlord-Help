'use client'

import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'

export function SubmitButton({
  children,
  kind = 'main',
  name,
  value,
}: {
  children: ReactNode
  kind?: 'main' | 'plain' | 'danger'
  name?: string
  value?: string
}) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" name={name} value={value} className={`adm-btn adm-btn--${kind}`} disabled={pending}>
      {pending ? 'Saving...' : children}
    </button>
  )
}
