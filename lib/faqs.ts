// Home page questions, one set per audience. Both sets are rendered in the HTML and the
// visitor's choice (data-audience on <html>) decides which one is visible.
// Answers only repeat what the service data (lib/services.ts) and config already state.

import { discountPercent } from './pricing'
import type { Faq } from './services'

export const AGENT_FAQS: Faq[] = [
  {
    q: 'What is a trade account and how do I open one?',
    a: 'A trade account is for letting and estate agents who outsource jobs to us. It gives you trade prices, one monthly invoice and bulk booking across your properties. Fill in the trade account form with your agency, the number of properties and branches, and the services you want. We get in touch to set the account up.',
  },
  {
    q: 'What is the trade price, and how am I invoiced?',
    a: `Choose the letting agent view on the services and prices page to see trade prices, which are ${discountPercent}% below the landlord price on every service with a set price, and your trade rate is confirmed when your account is set up. Trade accounts get one invoice a month for the jobs done across your portfolio, instead of paying job by job. Nothing is charged online.`,
  },
  {
    q: 'Can I book many properties or jobs in one request?',
    a: 'Yes. Choose letting agent on the quote form and add each property with its postcode, address and bedrooms, up to 10 in one request. For a longer list, say so in the notes. You can also add your branch and your own reference for the landlord or client.',
  },
  {
    q: 'What do the reports look like, and can I pass them to landlords and tenants?',
    a: 'Certificates and reports are issued digitally, ready for you to store and pass on to your landlords and tenants. Ask us about adding your agency branding to reports.',
  },
  {
    q: 'How are access and keys arranged with tenants?',
    a: 'Tell us in your request how access will be arranged, for example whether the tenant will let the engineer in or who holds the keys. Access to an occupied home has to be agreed with the tenant with reasonable notice, so put the tenant contact arrangements in the notes.',
  },
  {
    q: 'What turnaround should I expect?',
    a: 'These are targets, not guarantees. Gas safety checks are available from 2 working days, subject to availability, PAT testing needs 5 days notice, and a referencing initial report is usually back within 24 hours with the full report in around 3 working days. Each service page states its own timings.',
  },
  {
    q: 'Who carries out the work, and which areas do you cover?',
    a: 'The jobs are delivered by the House of Lettings team and its qualified engineers, assessors and inventory clerks. Gas safety checks are carried out by Gas Safe registered engineers. Enter the property postcode on the quote form and we will confirm whether we can cover it.',
  },
]

export const LANDLORD_FAQS: Faq[] = [
  {
    q: 'Do you charge a management fee?',
    a: 'No. Landlord Help sells individual services. You pay the price shown for the job you book, and nothing is taken from your rent. There is no management agreement.',
  },
  {
    q: 'Which checks does the law require before I let a property?',
    a: 'In England you need a gas safety record every 12 months for any gas appliance, an electrical safety report (EICR) at least every 5 years, and an EPC, generally with a rating of E or above for a new let. You must also protect the deposit in a government approved scheme within 30 days, give the tenant the current How to Rent guide, and check that adult tenants have the right to rent. This is general information, not legal advice. The full checklist is on our landlords page.',
  },
  {
    q: 'How does booking work, and when do I pay?',
    a: 'Send a quote request with the services, the property and your preferred date. Our team confirms the exact price and the date with you before anything is booked. You pay nothing online, and payment is agreed with you when the price and date are confirmed.',
  },
  {
    q: 'Do I need to be at the property?',
    a: 'That depends on the job and who has the keys. Tell us in your request how access will be arranged, for example whether the tenant will let the engineer in. If the home is occupied, access is agreed with the tenant with reasonable notice. For a move in handover, the clerk meets the tenant at the property.',
  },
  {
    q: 'Will you remind me when a certificate needs renewing?',
    a: 'We do not send renewal reminders at the moment, so note the expiry dates yourself. A gas safety check done in the 2 months before the old one expires keeps your original renewal date, an EICR is needed at least every 5 years, and an EPC lasts 10 years.',
  },
  {
    q: 'Are the prices final?',
    a: 'Prices marked "from" depend on the size and location of the property, and some services are quoted per case. We confirm the exact price with you before you commit.',
  },
  {
    q: 'Which parts of the UK do you cover?',
    a: 'Enter the property postcode on the quote form and we will confirm whether we can cover it. Legal information on this site is written for England unless stated.',
  },
]

/** Union of both sets for the FAQPage JSON-LD, deduplicated by question. */
export function allFaqs(): Faq[] {
  const seen = new Set<string>()
  return [...LANDLORD_FAQS, ...AGENT_FAQS].filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true)))
}
