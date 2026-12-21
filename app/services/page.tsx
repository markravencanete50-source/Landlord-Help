import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ServiceCatalogue } from '@/components/ServiceCatalogue'
import { CtaBand } from '@/components/ServiceCta'
import { CATEGORIES, SERVICES, servicePath } from '@/lib/services'
import { absoluteUrl } from '@/lib/config'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: `All Landlord Services | ${SERVICES.length} Services at Fixed Prices | Landlord Help`,
  description:
    'Gas safety, EICR, EPC, inventories, referencing, marketing, legal and insurance. Every service priced individually, with trade pricing for letting agents.',
  path: '/services',
  absolute: true,
})

export default function ServicesPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: SERVICES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: absoluteUrl(servicePath(s)),
    })),
  }
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
        eyebrow="Pay as you go"
        title="Individual Landlord Services"
        subtitle={`${SERVICES.length} services in ${CATEGORIES.length} groups. Book any of them on its own, at a fixed price, with no management fee. Prices include VAT where it applies.`}
        note={'"From" prices are starting rates. The final cost depends on the size and location of the property.'}
        image="/images/services-ladder-brick-house.webp"
        imageAlt="An adviser going through paperwork with two clients"
        ctas={[
          { label: 'Get a quote', href: '/quote' },
          { label: 'See all prices', href: '/pricing', variant: 'ghost' },
        ]}
        float={{ label: 'Every price', value: 'Up front', sub: 'Pay only for what you need' }}
      />
      <ServiceCatalogue />
      <CtaBand
        title="Not sure what you need?"
        text="Read the guides on gas safety, electrical safety and EPCs, or send us the property details."
        primary={{ href: '/quote', label: 'Get a quote' }}
        secondary={{ href: '/guides', label: 'Read the guides' }}
      />
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
    </>
  )
}
