import type { MetadataRoute } from 'next'
import { absoluteUrl, PAGES_UPDATED } from '@/lib/config'
import { GUIDES } from '@/lib/guides'
import { REVIEWED_ON } from '@/lib/service-depth'
import { CATEGORIES, SERVICES, servicePath } from '@/lib/services'

// The dates are the real ones. Search engines stop trusting a sitemap that says everything changed today.
export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ['/', '/services', '/what-you-need', '/for-agents', '/for-landlords', '/quote', '/trade-account', '/guides', '/about', '/contact', '/privacy', '/terms']
  const checked = [...CATEGORIES.map((c) => `/services/${c.id}`), ...SERVICES.map(servicePath), ...GUIDES.map((g) => `/guides/${g.slug}`)]
  return [
    ...fixed.map((p) => ({ url: absoluteUrl(p), lastModified: PAGES_UPDATED })),
    ...checked.map((p) => ({ url: absoluteUrl(p), lastModified: REVIEWED_ON.iso })),
  ]
}
