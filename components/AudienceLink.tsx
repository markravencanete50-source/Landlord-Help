'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { setAudience } from '@/lib/audience'
import type { Audience } from '@/lib/pricing'

/** A link that also switches the site to landlord or agent prices. */
export function AudienceLink({ to, href, className, children }: { to: Audience; href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={className} onClick={() => setAudience(to)}>
      {children}
    </Link>
  )
}
