import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { ServiceCatalogue } from '@/components/ServiceCatalogue'
import { CtaBand } from '@/components/ServiceCta'
import { SERVICES, servicePath } from '@/lib/services'
import { absoluteUrl } from '@/lib/config'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: `Landlord Services and Prices | ${SERVICES.length} Services | Landlord Help`,
  description:
    'Gas safety, EICR, EPC, inventories, referencing, marketing, legal and insurance. Every service priced individually, for landlords and letting agents.',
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
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services and prices' }]}
        title="Services and prices"
        image="/images/hero-uk-terraced-street.webp"
        imageAlt="A street of brick terraced houses with bay windows"
        subtitle={`${SERVICES.length} landlord services, each priced on its own. Prices marked “from” depend on the size and location of the property.`}
      />
      <ServiceCatalogue />
      <CtaBand
        title="Not sure what you need?"
        text="Read the guides on gas safety, electrical safety and EPCs, or send us the property details."
        primary={{ href: '/quote', label: 'Request an estimate' }}
        secondary={{ href: '/guides', label: 'Read the guides' }}
      />
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
    </>
  )
}
