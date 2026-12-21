'use client'

import { setAudience, useAudience } from '@/lib/audience'

export function AudienceSwitch({ variant = 'dark', label = 'Show prices for' }: { variant?: 'dark' | 'light'; label?: string }) {
  const audience = useAudience()
  return (
    <div className={variant === 'light' ? 'switch switch--light' : 'switch'} role="group" aria-label={label}>
      <button type="button" aria-pressed={audience === 'agent'} onClick={() => setAudience('agent')}>
        I&rsquo;m a letting agent
      </button>
      <button type="button" aria-pressed={audience === 'landlord'} onClick={() => setAudience('landlord')}>
        I&rsquo;m a landlord
      </button>
    </div>
  )
}
