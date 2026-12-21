import type { Metadata, Viewport } from 'next'
import { Albert_Sans, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { MotionLayer } from '@/components/MotionLayer'
import { JsonLd } from '@/components/JsonLd'
import { SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from '@/lib/config'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  weight: ['500', '700', '800'],
})
const text = Albert_Sans({
  subsets: ['latin'],
  variable: '--font-albert',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Landlord Services at Fixed Prices | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Gas safety certificates, EICRs, EPCs, inventories, referencing and more. Every landlord service priced up front, for letting agents and private landlords across the UK.',
  alternates: { canonical: absoluteUrl('/') },
  openGraph: { siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0f3328',
  width: 'device-width',
  initialScale: 1,
}

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_TAGLINE,
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${text.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MotionLayer />
        <JsonLd data={organisation} />
      </body>
    </html>
  )
}
