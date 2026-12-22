'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

/** Public header and footer. Hidden inside the admin, which has its own. */
export function SiteOnly({ children }: { children: ReactNode }) {
  return usePathname().startsWith('/admin') ? null : children
}
