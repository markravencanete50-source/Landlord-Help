// Short guides. UK law, written for England unless stated.
// LEGAL COPY: review before launch. Rules change, so each guide carries a "check the current rules" note.

import { priceOrder } from './order-price'
import { formatGBP } from './pricing'
import { SOURCES } from './service-depth'
import type { Source } from './service-depth'
import { getService, headlinePrice } from './services'

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'h2'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }

export const TOPICS = ['Law and registration', 'Safety certificates', 'Costs and deposits'] as const

export type Guide = {
  slug: string
  topic: (typeof TOPICS)[number]
  title: string
  metaTitle: string
  summary: string
  description: string
  /** Services this guide leads to. The first is the main one. */
  serviceIds: string[]
  /** Service whose photograph suits this guide, when it is not the main one. */
  photo?: string
  sources: Source[]
  faqs: { q: string; a: string }[]
  body: GuideBlock[]
}

// ---- the cost guide is worked out from the live price list, so it can never disagree with the service pages
const gbp = (id: string) => headlinePrice(getService(id)!).replace(/\u00a0/g, ' ')
const total = (services: string[], bedrooms: number) => priceOrder(services, [{ bedrooms: String(bedrooms) }]).total
const LEGAL_CHECKS = ['gas-safety', 'eicr', 'epc']
const REGISTER_FEE = 65
/** The three checks spread over how long each one lasts, plus the register fee. */
const perYear = (beds: number, gas: boolean) =>
  Math.round((gas ? total(['gas-safety'], beds) : 0) + total(['eicr'], beds) / 5 + total(['epc'], beds) / 10 + REGISTER_FEE)
const HOMES: [string, number, boolean][] = [
  ['1-bedroom flat, no gas', 1, false],
  ['2-bedroom flat with gas', 2, true],
  ['3-bedroom house with gas', 3, true],
  ['4-bedroom house with gas', 4, true],
]

const COST_GUIDE: Guide = {
  slug: 'cost-of-letting-a-property',
  topic: 'Costs and deposits',
  title: 'What it costs to let a property',
  metaTitle: 'What It Costs to Let a Property: Landlord Price Guide',
  summary: 'What the legal checks cost, what is optional, and worked totals for four sizes of home.',
  description: `The legal checks for a 2-bedroom rental with gas cost from ${formatGBP(total(LEGAL_CHECKS, 2))}. See each price, how often you pay it and totals by property size.`,
  serviceIds: ['gas-safety', 'eicr', 'epc', 'inventory-handover', 'referencing-service', 'document-tenancy-checks'],
  photo: 'rent-guarantee',
  sources: [SOURCES.gasLandlords, SOURCES.electrical, SOURCES.epc, SOURCES.register, SOURCES.fees],
  faqs: [
    { q: 'How much do the legal checks cost for a rental property?', a: `For a 2-bedroom home with gas, from ${formatGBP(total(LEGAL_CHECKS, 2))} with Landlord Help: a gas safety certificate, an EICR and an EPC. Without gas it is from ${formatGBP(total(['eicr', 'epc'], 2))}.` },
    { q: 'Do I pay for all of them every year?', a: 'No. The gas safety check is yearly, an EICR is needed at least every 5 years and an EPC lasts 10 years. The landlord register in England is a yearly fee.' },
    { q: 'Can I charge the tenant for any of this?', a: 'No. In England the landlord or agent pays for certificates, referencing, inventories and tenancy paperwork. The Tenant Fees Act limits what tenants can be asked to pay.' },
  ],
  body: [
    { type: 'p', text: `The three legal checks for a 2-bedroom rental with gas cost from ${formatGBP(total(LEGAL_CHECKS, 2))}: a gas safety certificate, an electrical report (EICR) and an energy certificate (EPC). Everything else depends on how much of the letting you do yourself. The prices here are our own and include VAT where it applies.` },
    { type: 'h2', text: 'What the legal checks cost' },
    {
      type: 'table',
      head: ['Check', 'Price', 'How often'],
      rows: [
        ['Gas safety certificate', gbp('gas-safety'), 'Every 12 months, if there is gas'],
        ['EICR', `${formatGBP(total(['eicr'], 1))} for 1 bedroom, ${formatGBP(total(['eicr'], 2))} for 2`, 'At least every 5 years'],
        ['EPC', gbp('epc'), 'Every 10 years'],
        ['Landlord register', `${formatGBP(REGISTER_FEE)}, paid to the government`, 'Every year, for each property in England'],
      ],
    },
    { type: 'h2', text: 'Total for your size of property' },
    {
      type: 'table',
      head: ['Property', 'All checks at once', 'Average per year'],
      rows: HOMES.map(([name, beds, gas]) => [name, `from ${formatGBP(total(gas ? LEGAL_CHECKS : ['eicr', 'epc'], beds))}`, `about ${formatGBP(perYear(beds, gas))}`]),
    },
    { type: 'p', text: 'The yearly average spreads each check over how long it lasts and adds the register fee. It leaves out repairs, which are the part nobody can price in advance.' },
    { type: 'h2', text: 'What it costs to find and check a tenant' },
    {
      type: 'table',
      head: ['Job', 'Price', 'Do you have to?'],
      rows: [
        ['Portal advertising', gbp('portal-advertising'), 'No. You can find a tenant yourself'],
        ['Photos and floor plan', gbp('photos-floorplans'), 'No, but listings depend on them'],
        ['Accompanied viewings', gbp('accompanied-viewings'), 'No. Useful if you live far away'],
        ['Tenant referencing', gbp('referencing-service'), 'No, but rent guarantee cover usually needs it'],
        ['Tenancy agreement', gbp('document-tenancy-checks'), 'Written tenancy details are required. We can prepare them'],
        ['Inventory and handover', gbp('inventory-handover'), 'No, but it is your main evidence in a deposit dispute'],
      ],
    },
    { type: 'h2', text: 'Costs that are easy to forget' },
    {
      type: 'ul',
      items: [
        'Smoke alarms, and carbon monoxide alarms where they are needed. They must work on the day the tenancy starts.',
        'A selective or HMO licence, if your council requires one. Fees are set by each council.',
        'Fixing anything the electrical report marks as dangerous, normally within 28 days.',
        'Landlord insurance. A standard home policy usually does not cover a let property.',
      ],
    },
    { type: 'h2', text: 'How to spend less' },
    {
      type: 'ul',
      items: [
        'Check the dates you already have. An EPC lasts 10 years, so the last one may still be valid.',
        'Book the gas check in the 2 months before it runs out. You keep the same renewal date and lose nothing.',
        'Do the parts you have time for, such as viewings, and pay only for the ones you do not.',
      ],
    },
  ],
}

export const GUIDES: Guide[] = [
  {
    slug: 'register-your-rental-property',
    topic: 'Law and registration',
    title: 'The landlord register: dates, cost and documents',
    metaTitle: 'Landlord Register England: Dates by Region and £65 Fee',
    summary: 'When your region opens, what it costs, and the certificates you need before you start.',
    description:
      'Every rental property in England must be registered. See your region’s dates, the £65 yearly fee, the certificates you need and the penalties.',
    serviceIds: ['gas-safety', 'eicr', 'epc'],
    sources: [SOURCES.register, SOURCES.rra],
    faqs: [
      { q: 'Can my letting agent register for me?', a: 'Not completely. You must start the registration and pay the fee yourself. An agent can add tenancy and safety information once the property has a registration number, but you remain responsible for it being right.' },
      { q: 'Can I register before my region opens?', a: 'Yes. You can register before your region’s start date.' },
      { q: 'What if I miss a certificate?', a: 'Evidence can be supplied within 28 days of submitting the registration. After that the property may be deactivated.' },
    ],
    body: [
      { type: 'p', text: 'Private landlords in England now have to register themselves and every property they let. The service opened on 15 December 2026 and is rolling out one region at a time, with each region given three months.' },
      { type: 'h2', text: 'When does my region open?' },
      {
        type: 'table',
        head: ['Region', 'Opens', 'Register by'],
        rows: [
          ['West Midlands', '15 December 2026', '14 March 2027'],
          ['East of England', '15 January 2027', '14 April 2027'],
          ['East Midlands', '15 February 2027', '14 May 2027'],
          ['South East', '15 March 2027', '14 June 2027'],
          ['Yorkshire and the Humber', '15 April 2027', '14 July 2027'],
          ['North West', '15 May 2027', '14 August 2027'],
          ['North East', '15 June 2027', '14 September 2027'],
          ['London', '15 July 2027', '14 October 2027'],
          ['South West', '15 August 2027', '14 November 2027'],
        ],
      },
      { type: 'h2', text: 'Who has to register' },
      { type: 'p', text: 'Any private landlord in England whose property is occupied by tenants on an assured or regulated tenancy. If a property has joint landlords, each of them must register.' },
      { type: 'h2', text: 'What it costs' },
      { type: 'p', text: 'Registering yourself is free. Each property costs £65 a year, with no VAT. The first payment is reduced during the rollout, depending on when you register.' },
      { type: 'h2', text: 'What you need to have ready' },
      {
        type: 'ul',
        items: [
          'A gas safety record, if the property has a gas supply.',
          'An electrical safety certificate or report.',
          'An Energy Performance Certificate.',
          'Property and tenancy details, including the rent.',
          'A correspondence address in England or Wales.',
          'Details of any managing agent, freeholder and licence.',
        ],
      },
      { type: 'p', text: 'Check the dates on all three certificates now. If one is missing or about to expire, book it before your region opens, when engineers are likely to be busier.' },
      { type: 'h2', text: 'What happens if you do not register' },
      { type: 'p', text: 'Councils can impose penalties of up to £7,000 for failing to register, and up to £40,000 for false information or repeated breaches. The government has also said that unregistered landlords will be stopped from getting possession on most grounds.' },
    ],
  },
  {
    slug: 'renters-rights-act-for-landlords',
    topic: 'Law and registration',
    title: "Renters' Rights Act: what landlords need to do",
    metaTitle: "Renters' Rights Act for Landlords: What Changed in 2026",
    summary: 'Rolling tenancies, no Section 21, new paperwork and higher penalties, explained in plain English.',
    description:
      "What changed for private landlords in England on 1 May 2026: rolling tenancies, possession, rent increases, pets, written information and penalties.",
    serviceIds: ['document-tenancy-checks', 'referencing-service', 'mid-tenancy-inspection'],
    sources: [SOURCES.rra, SOURCES.written, SOURCES.notice, SOURCES.rentIncrease, SOURCES.advance],
    faqs: [
      { q: 'Did my old tenancy change automatically?', a: 'Yes. On 1 May 2026 assured and assured shorthold tenancies in England became rolling tenancies, whatever end date was written in the agreement.' },
      { q: 'Can I still use Section 21?', a: 'No. It ended on 1 May 2026, and the last date to start court action on an older notice has passed.' },
      { q: 'Does this apply in Wales and Scotland?', a: 'No. Wales and Scotland have their own tenancy laws.' },
    ],
    body: [
      { type: 'p', text: "The Renters' Rights Act is the biggest change to private renting in England for decades. Most of it took effect on 1 May 2026. This guide covers what a landlord has to do differently." },
      { type: 'h2', text: 'What changed on 1 May 2026' },
      {
        type: 'table',
        head: ['Subject', 'The rule now'],
        rows: [
          ['Length of tenancy', 'Rolling, with no fixed end date'],
          ['Ending a tenancy', 'Section 8 only, with a legal ground'],
          ['Tenant’s notice', 'Two months at most'],
          ['Rent increases', 'Once a year, with at least two months’ notice'],
          ['Rent in advance', 'No more than one month, and only once the agreement is signed'],
          ['Advertised rent', 'You cannot ask for or accept more'],
          ['Pets', 'Consider every request and do not refuse unreasonably'],
          ['Children and benefits', 'You cannot turn people away for either'],
        ],
      },
      { type: 'h2', text: 'The paperwork you must give' },
      { type: 'p', text: 'For a new tenancy, you must give the tenant written information about its key terms before it is agreed. That includes names, address, rent, deposit, bills, notice, repairs, gas and electrical safety, and pets. Most landlords put it all in the tenancy agreement.' },
      { type: 'p', text: 'For a written tenancy that began before 1 May 2026, you had to give the tenant the official Information Sheet by 31 May 2026. It must be the exact document, printed or attached as a PDF. A link does not count.' },
      { type: 'h2', text: 'Getting your property back' },
      {
        type: 'table',
        head: ['Reason', 'Notice', 'Main condition'],
        rows: [
          ['Rent arrears (ground 8)', '4 weeks', 'At least 3 months’ rent owed at notice and at the hearing'],
          ['Selling (ground 1A)', '4 months', 'Not in the first 12 months'],
          ['You or family moving in (ground 1)', '4 months', 'Not in the first 12 months'],
          ['Antisocial behaviour (ground 14)', 'Can start court action at once', 'The court decides if it is reasonable'],
        ],
      },
      { type: 'p', text: 'If you use the selling or moving-in ground, you cannot market or re-let the property for 12 months afterwards.' },
      { type: 'h2', text: 'Penalties' },
      { type: 'p', text: 'Councils can impose up to £7,000 for a first or minor breach and up to £40,000 for serious or repeated ones.' },
      { type: 'h2', text: 'What to do now' },
      {
        type: 'ul',
        items: [
          'Replace old tenancy agreement templates.',
          'Confirm every existing tenant has had the Information Sheet.',
          'Reference every adult carefully. The choice of tenant matters more than it used to.',
          'Keep dated inspection reports, rent records and messages.',
          'Find out when your region opens on the landlord register.',
        ],
      },
    ],
  },
  {
    slug: 'deposit-dispute-evidence',
    topic: 'Costs and deposits',
    title: 'Deposit disputes: the evidence that decides them',
    metaTitle: 'Deposit Dispute Evidence: What Landlords Must Prove',
    summary: 'Who has to prove what, which documents matter, and how fair wear and tear is judged.',
    description:
      'How tenancy deposit disputes are decided, what evidence landlords and agents need, how fair wear and tear works, and why claims fail.',
    serviceIds: ['inventory-handover', 'check-out', 'check-comparison'],
    sources: [SOURCES.mydeposits, SOURCES.tdsStats, SOURCES.deposit],
    faqs: [
      { q: 'How common are deposit disputes?', a: 'Rare. Around 1% of deposits, 46,950 cases, needed formal adjudication in the 12 months to March 2025.' },
      { q: 'Can I claim for a full redecoration?', a: 'Only if the damage goes beyond normal wear, and usually only part of the cost. The age of the decoration and the length of the tenancy are taken into account.' },
      { q: 'Does an adjudicator visit the property?', a: 'No. They decide using the written and photographic evidence they are sent.' },
    ],
    body: [
      { type: 'p', text: 'The deposit is the tenant’s money. If you want to keep some of it, you have to show why. When you and the tenant cannot agree, the deposit scheme can decide, using only the evidence you both send.' },
      { type: 'h2', text: 'What people argue about' },
      {
        type: 'table',
        head: ['Reason', 'Share of disputes, 2024 to 2025'],
        rows: [
          ['Cleaning', '54%'],
          ['Damage', '49%'],
          ['Redecoration', '31%'],
          ['Gardening', '14%'],
          ['Rent arrears', '10%'],
        ],
      },
      { type: 'p', text: 'One dispute can involve several reasons, so the figures add up to more than 100%. They come from the Tenancy Deposit Scheme.' },
      { type: 'h2', text: 'The documents that matter' },
      {
        type: 'ul',
        items: [
          'The signed tenancy agreement, showing what the deposit can be used for.',
          'A detailed check-in inventory, agreed by the tenant.',
          'A check-out report covering the same items.',
          'Dated photographs or video from both ends of the tenancy.',
          'Invoices or quotes from independent contractors.',
          'Messages with the tenant about the problem.',
        ],
      },
      { type: 'h2', text: 'Fair wear and tear' },
      { type: 'p', text: 'You cannot charge for the normal effects of living somewhere. Faded paint, light carpet flattening and worn fabric are usually fair wear and tear. Deep stains, burns and tears usually are not.' },
      { type: 'p', text: 'Adjudicators look at the length of the tenancy, how many people lived there, and the age and condition of the item at the start.' },
      { type: 'h2', text: 'You cannot come out better off' },
      { type: 'p', text: 'If a tenant ruins a carpet that was already halfway through its life, you will not be awarded the full price of a new one. Expect a share that reflects the use you had left.' },
      { type: 'h2', text: 'Why fair claims fail' },
      {
        type: 'ul',
        items: [
          'There was no inventory, or it was never shared with the tenant.',
          'The inventory says "good condition" with no detail or photographs.',
          'The check-out was done weeks later, or after cleaning.',
          'There is no invoice or quote to support the amount.',
        ],
      },
      { type: 'h2', text: 'Deadlines to remember' },
      { type: 'p', text: 'Protect the deposit within 30 days of receiving it, and give the tenant the required details in the same period. If you do not, a court can order you to pay up to three times the deposit. Once you agree the final amount, return it within 10 days.' },
    ],
  },
  {
    slug: 'landlord-gas-safety-rules',
    topic: 'Safety certificates',
    title: 'Landlord gas safety rules',
    metaTitle: 'Landlord Gas Safety Rules: The Annual CP12 Check',
    summary: 'Annual checks, who can do them, who must receive the certificate and how long to keep it.',
    description:
      'What landlords in Great Britain must do about gas safety: the annual check by a Gas Safe registered engineer, giving tenants the certificate and keeping records.',
    serviceIds: ['gas-safety'],
    sources: [SOURCES.gasLandlords, SOURCES.gasFaq, SOURCES.gasRecord],
    faqs: [
      {
        q: 'How often does a landlord need a gas safety check?',
        a: 'At least every 12 months for each gas appliance and flue provided for the tenant to use, carried out by a Gas Safe registered engineer.',
      },
      {
        q: 'Can I do the check early?',
        a: 'Yes. A check carried out in the 2 months before the previous one expires keeps your original renewal date.',
      },
      {
        q: 'How long must I keep gas safety records?',
        a: 'For at least 2 years.',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'If you let a property in Great Britain with any gas appliance, you have legal duties under the Gas Safety (Installation and Use) Regulations 1998. This guide covers the main ones. Northern Ireland has its own regulations.',
      },
      { type: 'h2', text: 'The annual gas safety check' },
      {
        type: 'p',
        text: 'Each gas appliance and flue you provide for tenants must be checked for safety at least every 12 months. The check must be done by an engineer on the Gas Safe Register who is qualified for the type of work. Ask to see their Gas Safe ID card.',
      },
      {
        type: 'p',
        text: 'The engineer issues a Landlord Gas Safety Record, often called a CP12. It records the appliances checked, any defects and what action was taken.',
      },
      { type: 'h2', text: 'Who must get a copy' },
      {
        type: 'ul',
        items: [
          'Existing tenants must be given a copy within 28 days of the check.',
          'New tenants must be given a copy before they move in.',
          'Keep a copy of each record for at least 2 years.',
        ],
      },
      { type: 'h2', text: 'Timing' },
      {
        type: 'p',
        text: 'There is no grace period after the certificate expires. If you have the check done in the 2 months before the expiry date, the new certificate keeps the original renewal date, so you do not lose time by booking early.',
      },
      { type: 'h2', text: 'Maintenance between checks' },
      {
        type: 'p',
        text: 'You must also keep the gas pipework, appliances and flues you supply in safe working order throughout the tenancy. If a tenant will not allow access for the check, keep a record of every attempt. The Health and Safety Executive looks for at least three, and you must never force entry. If a tenant reports a fault, act quickly and keep a record of what you did. A boiler service is not a legal requirement but is recommended.',
      },
      { type: 'h2', text: 'What happens if you do not comply' },
      {
        type: 'p',
        text: 'Failing to meet the gas safety duties is a criminal offence and can lead to prosecution. It can also affect your insurance. Rules and penalties can change, so check the current guidance on GOV.UK and from the Health and Safety Executive.',
      },
    ],
  },
  {
    slug: 'eicr-every-five-years',
    topic: 'Safety certificates',
    title: 'EICR: the 5-year electrical safety check',
    metaTitle: 'EICR Rules for Landlords: Every 5 Years in England',
    summary: 'What an EICR is, how often it is needed in England, and what to do with the report.',
    description:
      'Rental homes in England need an electrical inspection at least every 5 years. What an EICR covers, who gets a copy and what happens if it finds faults.',
    serviceIds: ['eicr'],
    sources: [SOURCES.electrical, SOURCES.register],
    faqs: [
      {
        q: 'How often is an EICR required in England?',
        a: 'At least every 5 years, or sooner if the previous report recommends a shorter interval.',
      },
      {
        q: 'What if the report says the installation is unsatisfactory?',
        a: 'Remedial work must be completed within 28 days of the report, or sooner if the report says so, and you must confirm this in writing to the tenant and, if asked, the local authority.',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'In England, the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020 require private landlords to have the fixed electrical installation in their rental properties inspected and tested by a qualified person. The rules in Wales, Scotland and Northern Ireland are different.',
      },
      { type: 'h2', text: 'What an EICR covers' },
      {
        type: 'p',
        text: 'An Electrical Installation Condition Report covers the fixed installation: wiring, sockets, light fittings, the consumer unit (fuse board) and circuits. It does not cover plug-in appliances, which can be checked separately with portable appliance testing (PAT).',
      },
      { type: 'h2', text: 'How often' },
      {
        type: 'p',
        text: 'At least every 5 years, or at the interval the inspector recommends if it is shorter. The report also has to be in place before a new tenancy starts.',
      },
      { type: 'h2', text: 'Who must get a copy' },
      {
        type: 'ul',
        items: [
          'Existing tenants: within 28 days of the inspection.',
          'New tenants: before they occupy the property.',
          'Prospective tenants: within 28 days of a written request.',
          'The local authority: within 7 days of a written request.',
        ],
      },
      { type: 'h2', text: 'If the report finds faults' },
      {
        type: 'p',
        text: 'The report will rate the installation satisfactory or unsatisfactory and give each problem a code. C1 means danger is present and C2 means potentially dangerous. Either one makes the report unsatisfactory. C3 is a recommended improvement, and FI means further investigation is advised. If the report is unsatisfactory, the landlord must have the remedial work done within 28 days, or sooner if the report specifies a shorter period, and confirm completion in writing.',
      },
      { type: 'h2', text: 'Penalties' },
      {
        type: 'p',
        text: 'Local authorities can issue financial penalties of up to £40,000 for breaches in England.',
      },
    ],
  },
  {
    slug: 'epc-minimum-rating-e',
    topic: 'Safety certificates',
    title: 'EPCs and the minimum rating of E',
    metaTitle: 'EPC Rules for Landlords: The Minimum Rating of E',
    summary: 'When you need an EPC, what the minimum rating is and where exemptions fit.',
    description:
      'You need a valid EPC before marketing a rental, and usually a rating of E or above. How long an EPC lasts and which exemptions exist.',
    serviceIds: ['epc'],
    sources: [SOURCES.epc, SOURCES.mees, SOURCES.register],
    faqs: [
      {
        q: 'What is the minimum EPC rating for a rental property?',
        a: 'In England and Wales a property generally needs a rating of E or above to be let, unless a valid exemption is registered.',
      },
      {
        q: 'How long is an EPC valid?',
        a: 'Ten years.',
      },
      {
        q: 'Do the rules change?',
        a: 'They can. The government has proposed raising the minimum standard for rented homes in future, so check current guidance before you plan improvements.',
      },
    ],
    body: [
      {
        type: 'p',
        text: 'An Energy Performance Certificate rates a property from A (most efficient) to G (least efficient) and recommends improvements. This guide covers England and Wales. Scotland and Northern Ireland have their own rules.',
      },
      { type: 'h2', text: 'When you need one' },
      {
        type: 'p',
        text: 'You must order an EPC before you market a property to let, and a copy must be made available to prospective tenants. A tenant should also be given a copy of the EPC at the start of the tenancy.',
      },
      { type: 'h2', text: 'The minimum rating' },
      {
        type: 'p',
        text: 'Under the Minimum Energy Efficiency Standards, a privately rented property in England or Wales generally has to have an EPC rating of at least E. If the property is below E, you need to carry out improvements, or register a valid exemption, before you let it. Councils can fine up to £2,000 for letting below the standard for less than three months and up to £4,000 for longer, with a limit of £5,000 per property. You are not currently required to spend more than £3,500 including VAT on improvements.',
      },
      { type: 'h2', text: 'How long an EPC lasts' },
      {
        type: 'p',
        text: 'An EPC is valid for 10 years. You can reuse a valid certificate for new tenancies in that time, although a new one may be worth having if you have carried out improvements and want the rating to reflect them.',
      },
      { type: 'h2', text: 'Looking ahead' },
      {
        type: 'p',
        text: 'The government has said it wants as many privately rented homes as possible to reach band C by 2030, and is looking at options after a consultation in 2026. No band C requirement is in force today, but it is worth keeping in mind when you replace a boiler, windows or insulation.',
      },
    ],
  },
  COST_GUIDE,
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}
