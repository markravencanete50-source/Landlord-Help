import type { Metadata } from 'next'
import { absoluteUrl, SITE_NAME } from './config'

export function pageMeta(opts: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const title = opts.absolute ? { absolute: opts.title } : opts.title
  const fullTitle = opts.absolute ? opts.title : `${opts.title} | ${SITE_NAME}`
  return {
    title,
    description: opts.description,
    alternates: { canonical: absoluteUrl(opts.path) },
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url: absoluteUrl(opts.path),
      siteName: SITE_NAME,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: { card: 'summary', title: fullTitle, description: opts.description },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  }
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
