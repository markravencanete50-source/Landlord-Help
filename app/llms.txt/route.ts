import { absoluteUrl, SITE_NAME } from '@/lib/config'
import { GUIDES } from '@/lib/guides'
import { REVIEWED_ON } from '@/lib/service-depth'
import { CATEGORIES, headlinePrice, servicePath, servicesIn } from '@/lib/services'

export const dynamic = 'force-static'

/** A plain summary of the site for AI assistants, built from the same data as the pages so the prices always match. */
export function GET() {
  const link = (name: string, path: string, text: string) => `- [${name}](${absoluteUrl(path)}): ${text}`
  const text = [
    `# ${SITE_NAME}`,
    '',
    '> Landlord services in the UK, sold one at a time with prices shown up front, for private landlords and letting agents. No management contract. Jobs are delivered by the House of Lettings team.',
    '',
    `Prices are in pounds and include VAT where it applies. "from" prices depend on the property. Legal information is for England unless stated and was last checked against official sources on ${REVIEWED_ON.text}.`,
    '',
    ...CATEGORIES.flatMap((c) => [`## ${c.title}`, '', ...servicesIn(c.id).map((s) => link(s.name, servicePath(s), `${headlinePrice(s).replace(/\u00a0/g, ' ')}. ${s.tagline}`)), '']),
    '## Guides',
    '',
    ...GUIDES.map((g) => link(g.title, `/guides/${g.slug}`, g.summary)),
    '',
    '## Start here',
    '',
    link('All services and prices', '/services', 'every service in one list.'),
    link('What does your rental need?', '/what-you-need', 'which checks and paperwork a property needs, and what they cost.'),
    link('Legal checklist for landlords', '/for-landlords', 'what is needed before letting a property in England.'),
    link('For letting agents', '/for-agents', 'trade accounts, bulk booking and monthly invoices.'),
    link('Order or request an estimate', '/quote', 'the form works out the total.'),
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
