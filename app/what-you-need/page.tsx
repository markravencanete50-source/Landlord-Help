import { JsonLd } from '@/components/JsonLd'
import { PageHero } from '@/components/PageHero'
import { PropertyCheck } from '@/components/PropertyCheck'
import { breadcrumbLd, pageMeta } from '@/lib/seo'
import './check.css'

export const metadata = pageMeta({
  title: 'What Does My Rental Need? | Landlord Checklist With Prices | Landlord Help',
  description:
    'Tick what applies to your rental property and see the safety certificates, reports and paperwork it needs, which are required by law in England, and what each one costs.',
  path: '/what-you-need',
  absolute: true,
})

export default function WhatYouNeedPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'What you need' }]}
        title="What does your rental need?"
        subtitle="Tick what is true about the property. You will see each job it needs, with the price."
      />
      <PropertyCheck />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'What you need', path: '/what-you-need' }])} />
    </>
  )
}
