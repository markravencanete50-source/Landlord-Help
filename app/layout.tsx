import type { Metadata, Viewport } from 'next'
import './globals.css'
import './fonts.css'
import { Navbar } from '@/components/Navbar'
import { SiteOnly } from '@/components/SiteOnly'
import { Footer } from '@/components/Footer'
import { MotionLayer } from '@/components/MotionLayer'
import { JsonLd } from '@/components/JsonLd'
import { AUDIENCE_BOOT_SCRIPT } from '@/lib/audience-boot'
import { SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from '@/lib/config'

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
  themeColor: '#0a162f',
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
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: AUDIENCE_BOOT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteOnly>
          <Navbar />
        </SiteOnly>
        <main id="main">{children}</main>
        <SiteOnly>
          <Footer />
          <MotionLayer />
        </SiteOnly>
        <JsonLd data={organisation} />
      </body>
    </html>
  )
}
