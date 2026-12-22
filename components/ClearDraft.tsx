'use client'

import { useEffect } from 'react'
import { clearDraft } from '@/lib/order-draft'

export function ClearDraft() {
  useEffect(clearDraft, [])
  return null
}
