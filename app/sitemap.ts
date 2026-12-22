import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/config'
import { CATEGORIES, SERVICES, servicePath } from '@/lib/services'
import { GUIDES } from '@/lib/guides'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const fixed = ['/', '/services', '/what-you-need', '/for-agents', '/for-landlords', '/quote', '/trade-account', '/guides', '/about', '/contact', '/privacy', '/terms']
  return [
    ...fixed.map((p) => ({ url: absoluteUrl(p), lastModified: now, priority: p === '/' ? 1 : 0.7 })),
    ...CATEGORIES.map((c) => ({ url: absoluteUrl(`/services/${c.id}`), lastModified: now, priority: 0.8 })),
    ...SERVICES.map((s) => ({ url: absoluteUrl(servicePath(s)), lastModified: now, priority: 0.9 })),
    ...GUIDES.map((g) => ({ url: absoluteUrl(`/guides/${g.slug}`), lastModified: now, priority: 0.6 })),
  ]
}
