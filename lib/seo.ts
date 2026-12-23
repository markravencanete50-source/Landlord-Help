import type { Metadata } from 'next'
import { absoluteUrl, COMPANY, CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, SITE_TAGLINE } from './config'

export function pageMeta(opts: { title: string; description: string; path: string; absolute?: boolean; image?: string }): Metadata {
  const title = opts.absolute ? { absolute: opts.title } : opts.title
  const fullTitle = opts.absolute ? opts.title : `${opts.title} | ${SITE_NAME}`
  const image = { url: absoluteUrl(opts.image ?? '/og/home.jpg'), width: 1200, height: 630 }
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
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: opts.description, images: [image.url] },
  }
}

// One company and one website, described once in the layout. Every other page points to them by @id.
export const ORG = { '@id': absoluteUrl('/#organization') }
const SITE = { '@id': absoluteUrl('/#website') }

export const siteLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      ...ORG,
      name: SITE_NAME,
      url: absoluteUrl('/'),
      logo: absoluteUrl('/icon.svg'),
      description: SITE_TAGLINE,
      legalName: COMPANY.name,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.street,
        addressLocality: COMPANY.city,
        postalCode: COMPANY.postcode,
        addressCountry: 'GB',
      },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      knowsAbout: ['Landlord gas safety certificates', 'Electrical Installation Condition Reports', 'Energy Performance Certificates', 'Property inventories', 'Tenant referencing', "Renters' Rights Act"],
    },
    { '@type': 'WebSite', ...SITE, name: SITE_NAME, url: absoluteUrl('/'), inLanguage: 'en-GB', publisher: ORG },
  ],
}

export function breadcrumbLd(items: { name: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      // The last step is the page itself, which needs no address.
      ...(it.href ? { item: absoluteUrl(it.href) } : {}),
    })),
  }
}

export function listLd(name: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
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
