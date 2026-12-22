// Service catalogue for Landlord Help.
// Content adapted from the House of Lettings service catalogue and rewritten for
// two audiences: letting/estate agents who outsource jobs, and private landlords.
// Prices are the House of Lettings standard prices (lib/additionalServices.ts in that repo), not the
// reduced office prices from its /api/service-pricing. Landlords and agents see the same prices.
//
// LEGAL COPY: statements about the law are for England unless stated. They must be
// reviewed by the owner before launch (see README, "Before launch").

import type { PriceLine } from './pricing'
import { formatGBP } from './pricing'

export type Faq = { q: string; a: string }

export type CategoryId = 'inventory' | 'marketing' | 'referencing' | 'compliance' | 'legal' | 'insurance'

export type Service = {
  id: string
  category: CategoryId
  name: string
  /** Short name for lists and chips. */
  short: string
  tagline: string
  /** Headline price in GBP. null = price on request. */
  price: number | null
  /** True when the headline price is a "from" price. */
  from?: boolean
  /** Unit for the headline price, for example "per applicant". */
  unit?: string
  /** Text when price is null. */
  priceText?: string
  /** Part of the title after the pipe, for example "Gas Safety Certificate (CP12)". */
  titleName: string
  whatItIs: string
  forAgents: string
  forLandlords: string
  included: string[]
  pricing: PriceLine[]
  goodToKnow: string[]
  faqs: Faq[]
  related: string[]
  popular?: boolean
}

export type Category = {
  id: CategoryId
  title: string
  short: string
  blurb: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'inventory',
    title: 'Inventory, Handover and Inspections',
    short: 'Inventory and inspections',
    blurb:
      'Independent, photo-backed condition reports and in-person handovers that protect the deposit position and keep a tenancy running smoothly.',
  },
  {
    id: 'marketing',
    title: 'Marketing and Viewings',
    short: 'Marketing and viewings',
    blurb: 'Photography, video, portal advertising and accompanied viewings to let a property faster.',
  },
  {
    id: 'referencing',
    title: 'Tenant and Guarantor Referencing',
    short: 'Referencing',
    blurb: 'Know exactly who you are letting to before you commit to a tenancy.',
  },
  {
    id: 'compliance',
    title: 'Safety Certificates and Compliance',
    short: 'Safety certificates',
    blurb: 'The legal essentials for a rental property, carried out by qualified engineers and assessors.',
  },
  {
    id: 'legal',
    title: 'Tenancy Paperwork and Legal',
    short: 'Tenancy and legal',
    blurb: 'Get the tenancy paperwork right at the start, and get proper support if a tenancy goes wrong.',
  },
  {
    id: 'insurance',
    title: 'Rent and Property Insurance',
    short: 'Insurance',
    blurb: 'Protect your rental income and the property itself.',
  },
]

export const SERVICES: Service[] = [
  // ---------------------------------------------------------------- inventory
  {
    id: 'inventory-handover',
    category: 'inventory',
    name: 'Inventory and Handover (Check-In)',
    short: 'Inventory and handover',
    tagline: 'A photographed condition report plus an in-person tenant handover.',
    price: 120,
    from: true,
    titleName: 'Inventory and Handover Check-In',
    popular: true,
    whatItIs:
      'An inventory is a detailed, photographed record of the condition and contents of a property at the start of a tenancy. It is the single most useful document if a deposit is ever disputed. We pair it with a handover: on move-in day the clerk meets the tenant at the property and walks them through how everything works, so the home is used correctly from day one.',
    forAgents:
      'Hand us the booking and your branch keeps its time. The clerk is independent, the report is photographed and digital, and the handover means your tenant leaves move-in day knowing where the stop-tap and fuse board are.',
    forLandlords:
      'If a deposit is disputed, adjudicators look at the evidence. A dated, photographed inventory signed by the tenant is the strongest evidence you can have.',
    included: [
      'An independent inventory clerk',
      'A detailed schedule of condition backed by photo evidence',
      'Meter readings taken and the cleaning standard documented',
      'In-person handover: the water stop-tap and how to shut it off in an emergency',
      'How to reset a tripped fuse at the fuse board, and the gas shut-off',
      'How the boiler and thermostat work, and how to lock up the property',
      'Keys handed over and digital signatures captured',
    ],
    pricing: [
      { label: 'Inventory only', amount: 85, mode: 'from' },
      { label: 'Inventory and handover (check-in)', amount: 120, mode: 'from' },
      { label: 'Furnished property', amount: 15, mode: 'add' },
      { label: 'Each bedroom beyond the first', amount: 15, mode: 'add' },
      { label: 'Handover booked on a different day', amount: 65, mode: 'add' },
    ],
    goodToKnow: [
      'The handover walks the tenant through the property in person to avoid misunderstandings later in the tenancy.',
      'Furnished properties take longer because each item is checked and photographed, so a supplement applies.',
      'The different-day supplement applies because the handover then needs a second visit by the clerk.',
      'Inventory costs cannot be passed on to the tenant under the Tenant Fees Act 2019.',
    ],
    faqs: [
      {
        q: 'Is an inventory a legal requirement?',
        a: 'No. It is not a legal requirement, but it is the evidence a deposit scheme adjudicator will look for if there is a dispute about damage or cleaning at the end of the tenancy.',
      },
      {
        q: 'What is the difference between an inventory and a handover?',
        a: 'The inventory records the condition and contents of the property. The handover is the in-person meeting with the tenant on move-in day where the clerk explains how the home works and hands over the keys.',
      },
      {
        q: 'Can the tenant be charged for it?',
        a: 'No. Under the Tenant Fees Act 2019 the cost of an inventory cannot be passed on to a tenant in England.',
      },
    ],
    related: ['check-out', 'check-comparison', 'mid-tenancy-inspection'],
  },
  {
    id: 'check-out',
    category: 'inventory',
    name: 'Check-Out Report',
    short: 'Check-out report',
    tagline: 'The end-of-tenancy condition report your deposit case is built on.',
    price: 89,
    titleName: 'Check-Out Report',
    popular: true,
    whatItIs:
      'At the end of the tenancy the clerk returns to the property and records its condition against the original inventory, documenting any damage, cleaning issues or missing items. For furnished properties the furniture is assessed and photographed as thoroughly as an inspection allows. It is the basis for any deposit deductions.',
    forAgents:
      'A consistent, photographed check-out on every ending tenancy, whichever branch it comes from, so deposit negotiations start from evidence and not from opinion.',
    forLandlords:
      'The report compares the property with how it was at the start of the tenancy, which is the evidence deposit schemes rely on when you propose a deduction.',
    included: [
      'An independent inventory clerk returns to the property',
      'A photographed schedule of condition at the end of the tenancy',
      'Furniture and furnishings assessed and photographed (furnished lets)',
      'Meter readings taken and a digital report issued',
    ],
    pricing: [
      { label: 'Check-out report', amount: 89, mode: 'exact' },
      { label: 'Each bedroom beyond the first', amount: 15, mode: 'add' },
    ],
    goodToKnow: [
      'Check-out compares the property with the start of the tenancy, so it works best alongside an inventory.',
      'A furnished property is an inspection, not a full survey: items are checked as far as is reasonable without dismantling furniture.',
      'Fair wear and tear is expected. Deductions should reflect damage or cleaning beyond that.',
    ],
    faqs: [
      {
        q: 'Do I need an inventory to book a check-out?',
        a: 'You can book a check-out on its own, but it is much stronger when there is a check-in inventory to compare against. Without one, it is harder to show what has changed.',
      },
      {
        q: 'Who attends?',
        a: 'An independent clerk visits the property. We will confirm the date with you once you have sent your request.',
      },
      {
        q: 'What happens if the tenant disagrees with the report?',
        a: 'Our Check-In / Check-Out Comparison service puts the inventory, any inspections and the check-out into one evidence pack for the deposit scheme.',
      },
    ],
    related: ['inventory-handover', 'check-comparison', 'mid-tenancy-inspection'],
  },
  {
    id: 'check-comparison',
    category: 'inventory',
    name: 'Check-In and Check-Out Comparison',
    short: 'Check-in / check-out comparison',
    tagline: 'Side-by-side evidence for a deposit dispute.',
    price: 89,
    titleName: 'Check-In and Check-Out Comparison Report',
    whatItIs:
      'If a deposit is disputed, this brings the check-in inventory, any mid-tenancy inspections and the check-out report together into one comparison. Differences are marked clearly and an evidence pack is prepared that you can submit to the deposit scheme.',
    forAgents:
      'Take the paperwork out of disputed deposits. Send us the reports and we return a clear, photographed comparison your team can submit without rebuilding the timeline.',
    forLandlords:
      'If the tenant is contesting your deductions, a clear side-by-side comparison with photographs makes your case far easier to follow.',
    included: [
      'Comparison of the check-in inventory against the check-out report',
      'Any mid-tenancy inspections factored into the timeline',
      'Differences clearly marked with supporting photographs',
      'An evidence pack prepared for the deposit scheme',
    ],
    pricing: [{ label: 'Comparison report', amount: 89, mode: 'exact' }],
    goodToKnow: [
      'Most useful where there is a disagreement over deposit deductions at the end of a tenancy.',
      'Strongest when an independent inventory, handover and check-out were all carried out.',
    ],
    faqs: [
      {
        q: 'Can you compare reports that someone else produced?',
        a: 'Tell us what you have in the notes of your request. We will confirm whether we can work from the existing reports before we start.',
      },
      {
        q: 'Does this guarantee the deduction is upheld?',
        a: 'No. The deposit scheme decides. A clear comparison simply gives the adjudicator the evidence in a form that is easy to follow.',
      },
    ],
    related: ['check-out', 'inventory-handover'],
  },
  {
    id: 'mid-tenancy-inspection',
    category: 'inventory',
    name: 'Mid-Tenancy Inspection',
    short: 'Mid-tenancy inspection',
    tagline: 'Catch small problems before they become expensive ones.',
    price: 89,
    titleName: 'Mid-Tenancy Inspection',
    whatItIs:
      'A mid-tenancy inspection is an in-person check on the property partway through a tenancy. It catches small problems early, such as a minor leak or poor upkeep, before they turn into expensive ones, and avoids surprises at check-out.',
    forAgents:
      'Routine inspections are time-consuming to schedule and write up. We attend, photograph and report so your team only deals with the exceptions.',
    forLandlords:
      'A visit with photographs and a written report gives you eyes on the property without travelling, and a record if issues need raising with the tenant.',
    included: [
      'An in-person visit to identify small issues early',
      'A written report with photographs',
      'Helps minimise deposit disputes at the end of the tenancy',
    ],
    pricing: [{ label: 'Per inspection', amount: 89, mode: 'exact' }],
    goodToKnow: [
      'The final price depends on the size and location of the property.',
      'Tenants must be given reasonable notice of an inspection, normally at least 24 hours in writing, and access is by agreement.',
    ],
    faqs: [
      {
        q: 'How often should a property be inspected?',
        a: 'There is no fixed legal frequency. Many landlords and agents inspect every six to twelve months. Check what your tenancy agreement and insurer expect.',
      },
      {
        q: 'Do we need the tenant to be in?',
        a: 'Access must be agreed with the tenant with reasonable notice. Tell us in your request how access will be arranged.',
      },
    ],
    related: ['virtual-inspection', 'check-out', 'inventory-handover'],
  },
  {
    id: 'virtual-inspection',
    category: 'inventory',
    name: 'Virtual Mid-Tenancy Inspection',
    short: 'Virtual inspection',
    tagline: 'A tenant-led inspection through our online portal.',
    price: 39,
    titleName: 'Virtual Mid-Tenancy Inspection',
    whatItIs:
      'A lower-cost, remote alternative to a visit. The tenant photographs the property and uploads the pictures through our online portal, and we review the condition and flag anything that needs attention. No appointment is needed.',
    forAgents:
      'Fill the gaps between full inspections cheaply, across a portfolio, without sending anyone out.',
    forLandlords:
      'A low-effort check for lower-risk tenancies, or between full visits, when you cannot travel to the property.',
    included: [
      'A guided, tenant-led inspection via our online portal',
      'Photographs uploaded by the tenant and reviewed by our team',
      'A short report flagging anything that needs attention',
    ],
    pricing: [{ label: 'Per virtual inspection', amount: 39, mode: 'exact' }],
    goodToKnow: [
      'Ideal between full inspections, or for lower-risk tenancies.',
      'It relies on the tenant taking the photographs, so it is not a substitute for a visit where you have concerns.',
    ],
    faqs: [
      {
        q: 'What if the tenant does not upload the photos?',
        a: 'We will let you know it has not been completed so you can decide whether to chase or book an in-person inspection instead.',
      },
      {
        q: 'Is a virtual inspection as good as a visit?',
        a: 'It is cheaper and quicker, but it only shows what the tenant photographs. Book an in-person inspection where you want a full independent view.',
      },
    ],
    related: ['mid-tenancy-inspection', 'check-out'],
  },
  // ---------------------------------------------------------------- marketing
  {
    id: 'portal-advertising',
    category: 'marketing',
    name: 'Advertising on Major Portals',
    short: 'Portal advertising',
    tagline: 'Your property advertised on Zoopla, OnTheMarket and the House of Lettings website.',
    price: 99,
    titleName: 'Property Portal Advertising',
    popular: true,
    whatItIs:
      'Most tenants start their search on the big property portals. We write and publish the advert on Zoopla, OnTheMarket and the House of Lettings website so it reaches the widest pool of tenants looking in the area.',
    forAgents:
      'Need portal reach without another subscription to manage? We list on your behalf for a one-time fee per property.',
    forLandlords:
      'Get in front of the same renters who use high street agents, without paying a management fee or a monthly advertising charge.',
    included: [
      'Advert listed on Zoopla',
      'Advert listed on OnTheMarket',
      'Advert listed on the House of Lettings website',
      'A professionally written property description',
      'Tenant enquiries passed to you, or handled by us if you add viewings',
    ],
    pricing: [{ label: 'One-time set-up fee', amount: 99, mode: 'exact' }],
    goodToKnow: [
      'A one-time fee: there is no monthly charge for the advert.',
      'Add Professional Photography and Floor Plan or a Video Tour to make the advert stand out.',
      'An EPC must be ordered before you advertise a property to let.',
      'Advertise the rent you will accept. Under the Renters\' Rights Act, inviting or accepting offers above the advertised rent is not permitted.',
    ],
    faqs: [
      {
        q: 'Is there a monthly fee?',
        a: 'No. The price is a one-time set-up fee.',
      },
      {
        q: 'Do I need an EPC before I advertise?',
        a: 'Yes. You must order an Energy Performance Certificate before the property is marketed. We can arrange one for you.',
      },
      {
        q: 'Who answers enquiries?',
        a: 'Enquiries are passed to you. If you add accompanied viewings, we can handle viewings on your behalf.',
      },
    ],
    related: ['photos-floorplans', 'video-tour', 'accompanied-viewings', 'epc'],
  },
  {
    id: 'photos-floorplans',
    category: 'marketing',
    name: 'Professional Photography and Floor Plan',
    short: 'Photography and floor plan',
    tagline: 'Stand-out listing photography with a floor plan included.',
    price: 75,
    from: true,
    titleName: 'Property Photography and Floor Plans',
    popular: true,
    whatItIs:
      'Professional photography and a floor plan make a listing stand out and attract more enquiries. Good photos are one of the biggest factors in how quickly a property lets.',
    forAgents:
      'Consistent, listing-ready photography and floor plans without employing a photographer or chasing freelancers.',
    forLandlords:
      'Your property is the product. Professional images and a clear floor plan help tenants understand what they are viewing before they ask to visit.',
    included: [
      'Professional-quality photographs with post-processing',
      'A floor plan to help tenants understand the layout',
    ],
    pricing: [{ label: 'Starting price', amount: 75, mode: 'from' }],
    goodToKnow: ['The final price depends on the size and location of the property.'],
    faqs: [
      {
        q: 'Do I need to tidy the property first?',
        a: 'Yes. Photographs work best when the property is clean, uncluttered and well lit. If the property is occupied, agree the visit time with the tenant.',
      },
      {
        q: 'How is the final price decided?',
        a: 'It depends on the size and location of the property. We confirm the price when we reply to your request.',
      },
    ],
    related: ['video-tour', 'portal-advertising', 'accompanied-viewings'],
  },
  {
    id: 'video-tour',
    category: 'marketing',
    name: 'Video Tour',
    short: 'Video tour',
    tagline: 'A filmed, professionally edited walk-through of the property.',
    price: 75,
    titleName: 'Property Video Tour',
    whatItIs:
      'A video tour lets prospective tenants experience the flow of a property before they visit, cutting down wasted viewings and attracting more serious enquiries. We film and edit a walk-through you can add to the listing.',
    forAgents:
      'Offer video tours on every instruction without building an in-house video team.',
    forLandlords:
      'Out-of-area tenants can see the property properly before travelling, which can reduce viewings that go nowhere.',
    included: [
      'A filmed walk-through of the property',
      'Professional editing, ready to add to your listing',
    ],
    pricing: [{ label: 'Filmed and edited video tour', amount: 75, mode: 'exact' }],
    goodToKnow: ['Often booked alongside professional photography for a complete marketing set.'],
    faqs: [
      {
        q: 'Where can I use the video?',
        a: 'You can add it to your listing and share it with enquirers. Check the portal you advertise on for its video requirements.',
      },
      {
        q: 'Can I book it with photography?',
        a: 'Yes. Select both services on the estimate form and say in the notes that you would like them in one visit.',
      },
    ],
    related: ['photos-floorplans', 'portal-advertising'],
  },
  {
    id: 'accompanied-viewings',
    category: 'marketing',
    name: 'Accompanied Viewings Service',
    short: 'Accompanied viewings',
    tagline: 'We show prospective tenants around when you cannot be there.',
    price: 45,
    from: true,
    titleName: 'Accompanied Viewings',
    whatItIs:
      'If nobody can be at the property to show prospective tenants around, this service sends someone to conduct viewings on your behalf. It is ideal for landlords who live away from the property, and for agents with a gap in cover.',
    forAgents:
      'Cover for busy periods, staff absence or branches that do not cover a particular area, without committing to extra headcount.',
    forLandlords:
      'Show the property to tenants without taking time off or travelling, if you live away or have a busy schedule.',
    included: ['Viewings conducted on your behalf when you cannot attend'],
    pricing: [{ label: 'Starting price', amount: 45, mode: 'from' }],
    goodToKnow: ['The final price depends on the property, location and number of viewings.'],
    faqs: [
      {
        q: 'How many viewings does the price cover?',
        a: 'The starting price is a guide. The final price depends on the property, location and number of viewings, and is confirmed when we reply.',
      },
      {
        q: 'Do you take offers and references?',
        a: 'This service covers conducting viewings. Referencing is available separately, per applicant.',
      },
    ],
    related: ['portal-advertising', 'referencing-service', 'photos-floorplans'],
  },
  // -------------------------------------------------------------- referencing
  {
    id: 'referencing-service',
    category: 'referencing',
    name: 'Tenant and Guarantor Referencing',
    short: 'Tenant referencing',
    tagline: 'Credit, previous landlord and income checks for every applicant.',
    price: 25,
    unit: 'per applicant',
    titleName: 'Tenant and Guarantor Referencing',
    popular: true,
    whatItIs:
      'Referencing checks whether a prospective tenant, or their guarantor, can afford the rent and has a reliable history. It combines a credit check, a previous-landlord check and an income and employment check, giving a clear picture before you commit to a tenancy.',
    forAgents:
      'One consistent referencing report per applicant, priced per head, with no minimum volume. Useful when you take instructions that do not come with referencing included.',
    forLandlords:
      'You carry the risk if a tenant stops paying. Referencing before you sign is the cheapest protection you can buy.',
    included: [
      'Credit check and risk score',
      'Previous-landlord check and letting history',
      'Income and employment verification',
      'Identity, fraud and linked-address checks',
      'County Court Judgments and court records (6 years)',
      'An affordability rating against the rent',
    ],
    pricing: [{ label: 'Per applicant referenced', amount: 25, mode: 'exact' }],
    goodToKnow: [
      'Charged per applicant. Reference every adult over 18 who will live in the property, plus any guarantors.',
      'The cost cannot be passed to the tenant: the Tenant Fees Act 2019 means the landlord or agent pays.',
      'Credit data is only available for applicants currently living in the UK.',
      'An initial report is usually back within 24 hours. The full report takes around 3 working days.',
      'Referencing does not replace the legal right to rent check, which is a separate duty.',
    ],
    faqs: [
      {
        q: 'Who has to be referenced?',
        a: 'Reference every adult who will be named on the tenancy and any guarantor. The price is per applicant.',
      },
      {
        q: 'Can I charge the tenant for referencing?',
        a: 'No. In England the Tenant Fees Act 2019 prevents landlords and agents charging tenants for referencing.',
      },
      {
        q: 'Does referencing include a right to rent check?',
        a: 'No. Right to rent checks are a separate legal duty for landlords in England and are not part of this service.',
      },
      {
        q: 'How long does it take?',
        a: 'An initial report is usually back within 24 hours, and the full report takes around 3 working days. These are typical timings, not guarantees.',
      },
    ],
    related: ['rent-guarantee', 'document-tenancy-checks', 'accompanied-viewings'],
  },
  // --------------------------------------------------------------- compliance
  {
    id: 'gas-safety',
    category: 'compliance',
    name: 'Gas Safety Certificate (CP12)',
    short: 'Gas safety (CP12)',
    tagline: 'Annual legal gas check by a Gas Safe registered engineer.',
    price: 70,
    from: true,
    titleName: 'Gas Safety Certificate (CP12)',
    popular: true,
    whatItIs:
      'If a rental property has any gas appliances such as a boiler, cooker or fire, the landlord must arrange a gas safety check by a Gas Safe registered engineer every 12 months. The engineer inspects each appliance, the pipework and the flues, and issues a Landlord Gas Safety Record, often called a CP12, confirming they are safe.',
    forAgents:
      'Annual renewals are the job that causes the most chasing. Send us the properties, and we book, attend and return the certificate so your compliance diary stays clean.',
    forLandlords:
      'This is not optional. A valid gas safety record, given to your tenant, is a legal duty for every let property with a gas appliance.',
    included: [
      'Gas Safe registered engineer call-out to the property',
      'Inspection of the boiler plus pipework and flues',
      'A digital CP12 certificate you can store and share',
      'Lead times from 2 working days (subject to availability)',
    ],
    pricing: [
      { label: 'Base price (covers the boiler)', amount: 70, mode: 'from' },
      { label: 'Each additional gas appliance', amount: 13, mode: 'add' },
      { label: 'Add a full boiler service', amount: 50, mode: 'add' },
    ],
    goodToKnow: [
      'The certificate is valid for 12 months. A check done in the two months before expiry keeps your original renewal date.',
      'Tenants must be given a copy within 28 days of the check, or before they move in if they are new, and the record must be kept for at least 2 years.',
      'Bookings are Monday to Friday, 8am to 6pm. Evenings and Saturdays are subject to availability.',
      'A boiler service is not legally required but is strongly recommended and is often needed to keep a manufacturer\'s warranty valid.',
    ],
    faqs: [
      {
        q: 'How often is a gas safety check required?',
        a: 'Every 12 months for each gas appliance and flue in a rental property, carried out by a Gas Safe registered engineer.',
      },
      {
        q: 'Who needs a copy of the certificate?',
        a: 'The tenant. Existing tenants must be given a copy within 28 days of the check. New tenants must have one before they move in.',
      },
      {
        q: 'Is a boiler service the same as a gas safety check?',
        a: 'No. The safety check is a legal requirement and confirms appliances are safe. A service maintains the boiler and is optional, though recommended.',
      },
      {
        q: 'What if the property has no gas?',
        a: 'Then a gas safety record is not required. Other safety duties still apply, such as electrical safety checks.',
      },
    ],
    related: ['eicr', 'epc', 'pat'],
  },
  {
    id: 'epc',
    category: 'compliance',
    name: 'Energy Performance Certificate (EPC)',
    short: 'EPC',
    tagline: 'The energy rating you need before marketing a property.',
    price: 65,
    from: true,
    titleName: 'Energy Performance Certificate (EPC)',
    popular: true,
    whatItIs:
      'An EPC rates how energy efficient a property is, from A (best) to G (worst). An EPC must be ordered before a property is marketed for let, and in England and Wales a new let currently needs a rating of E or above unless a registered exemption applies. An accredited assessor visits, measures the property and produces the certificate.',
    forAgents:
      'No listing goes live without a valid EPC. Add us to your onboarding and the certificate is ready when the photographs are.',
    forLandlords:
      'An EPC lasts 10 years, so you will often only need one when you first let or after a long gap. Check the rating before you advertise.',
    included: [
      'Visit from a qualified, accredited and insured assessor',
      'Assessment of up to 6 bedrooms as standard',
      'Certificate delivered electronically',
      'Refund if no assessor is available on your chosen date',
    ],
    pricing: [
      { label: 'Base price (up to 6 bedrooms)', amount: 65, mode: 'from' },
      { label: 'Each bedroom beyond 6', amount: 15, mode: 'add' },
    ],
    goodToKnow: [
      'An EPC lasts 10 years, so it rarely needs renewing during a tenancy.',
      'You must have ordered an EPC before the property is marketed.',
      'The minimum standard can change. Check current government guidance before planning energy upgrades.',
      'Scotland and Northern Ireland have their own rules.',
    ],
    faqs: [
      {
        q: 'What EPC rating does a rental property need?',
        a: 'In England and Wales a property generally needs a rating of E or better to be let on a new tenancy, unless a registered exemption applies.',
      },
      {
        q: 'How long does an EPC last?',
        a: 'Ten years. You can reuse a valid certificate for new tenancies in that time.',
      },
      {
        q: 'Do I have to give it to the tenant?',
        a: 'Yes. A valid EPC must be made available to prospective tenants, and it is commonly shown on the advert.',
      },
    ],
    related: ['gas-safety', 'eicr', 'portal-advertising'],
  },
  {
    id: 'eicr',
    category: 'compliance',
    name: 'Electrical Installation Condition Report (EICR)',
    short: 'EICR',
    tagline: 'The mandatory 5-year electrical safety inspection.',
    price: 170,
    titleName: 'EICR Electrical Safety Report',
    popular: true,
    whatItIs:
      'An EICR is a full inspection of the fixed electrical installation in a property: the wiring, sockets, consumer unit (fuse board) and circuits. In England, landlords must have the installation inspected and tested by a qualified person at least every 5 years. The engineer tests everything and reports any faults that need fixing.',
    forAgents:
      'Five-yearly EICRs are easy to miss across a large portfolio. Book them by property and keep reports in one place.',
    forLandlords:
      'A landlord who does not meet the duty can face a penalty of up to £40,000 from the local authority. An EICR also supports your position with insurers.',
    included: [
      'Full inspection by a qualified electrical engineer',
      'Testing of fuses and circuit breakers (RCDs and RCBOs)',
      'Up to 8 circuits and 1 fuse board included as standard',
      'A digital certificate',
      'A quote for any remedial work identified',
    ],
    pricing: [
      { label: 'Base price', amount: 170, mode: 'exact' },
      { label: 'Per bedroom, added to the base', amount: 15, mode: 'add' },
      { label: 'Each circuit beyond 8', amount: 15, mode: 'add' },
      { label: 'Each additional fuse board beyond the first', amount: 55, mode: 'add' },
    ],
    goodToKnow: [
      'The report lasts up to 5 years, or less if the inspector recommends a shorter interval.',
      'In England, a copy must go to existing tenants within 28 days, to new tenants before they move in, and to the local authority within 7 days if asked.',
      'If the report is unsatisfactory, remedial work must be completed within 28 days, or sooner if the report says so.',
      'Rules in Wales, Scotland and Northern Ireland differ.',
      'Bookings are Monday to Friday.',
    ],
    faqs: [
      {
        q: 'Is an EICR mandatory?',
        a: 'In England, yes: privately rented homes need an EICR at least every 5 years. Rules differ in Wales, Scotland and Northern Ireland.',
      },
      {
        q: 'What happens if the report finds faults?',
        a: 'Remedial work has to be completed within the period stated in the report, and in England no later than 28 days. We can quote for the remedial work, and a failed circuit is only re-tested once the work is done.',
      },
      {
        q: 'Is a PAT test the same as an EICR?',
        a: 'No. An EICR covers the fixed wiring. PAT testing covers plug-in appliances you supply with the property.',
      },
    ],
    related: ['pat', 'gas-safety', 'epc'],
  },
  {
    id: 'pat',
    category: 'compliance',
    name: 'Portable Appliance Testing (PAT)',
    short: 'PAT testing',
    tagline: 'Safety testing for the appliances you provide with the property.',
    price: 90,
    titleName: 'PAT Testing for Rental Properties',
    whatItIs:
      'PAT testing checks the safety of plug-in electrical appliances you provide with a property, such as kettles, microwaves, lamps and washing machines. It is not a legal requirement on its own, but it helps show the appliances you supply are safe, and many landlords have it done yearly in furnished lets.',
    forAgents:
      'Often booked at the same visit as the EICR on furnished properties. Offer it as an add-on to landlords who supply appliances.',
    forLandlords:
      'You are responsible for the safety of electrical items you supply. A PAT certificate is practical evidence you took reasonable care.',
    included: [
      'Testing of up to 10 electrical appliances',
      'Plug and fuse replacements where needed',
      'Minor faults corrected and the appliance re-tested on the spot',
      'A digital certificate of electrical safety',
      'Carried out by a qualified engineer',
    ],
    pricing: [
      { label: 'Base price (up to 10 appliances)', amount: 90, mode: 'exact' },
      { label: 'Each appliance beyond 10', amount: 2, mode: 'add' },
    ],
    goodToKnow: [
      'There is no fixed legal interval. It is often booked at the same time as the EICR.',
      'Available with 5 days\' notice. Bookings are Monday to Friday.',
    ],
    faqs: [
      {
        q: 'Is PAT testing a legal requirement for landlords?',
        a: 'There is no specific legal requirement for a PAT test on its own, but landlords must make sure supplied appliances are safe. Regular PAT testing is a common way to show that.',
      },
      {
        q: 'Which appliances are covered?',
        a: 'Plug-in appliances you supply, such as kettles, toasters, microwaves, lamps and washing machines. It does not cover tenants\' own appliances.',
      },
    ],
    related: ['eicr', 'gas-safety'],
  },
  // -------------------------------------------------------------------- legal
  {
    id: 'document-tenancy-checks',
    category: 'legal',
    name: 'Tenancy Agreement',
    short: 'Tenancy agreement',
    tagline: 'Property, landlord and tenancy checks, and the agreement prepared.',
    price: 199,
    titleName: 'Tenancy Agreement and Document Checks',
    whatItIs:
      'Before a tenancy starts, the paperwork has to be right. We check the property documents and the landlord and tenancy details, then prepare the tenancy agreement so the let starts on a sound footing. This is a check of the paperwork, not an inspection of the property.',
    forAgents:
      'Hand over the details and receive a checked, prepared agreement. Useful for one-off instructions and overflow.',
    forLandlords:
      'A tenancy agreement that matches the facts and the current rules gives you a clearer position if something goes wrong later.',
    included: [
      'Property documents check',
      'Landlord checks',
      'Tenancy checks',
      'A tenancy agreement prepared for the let',
    ],
    pricing: [{ label: 'One-time fee per tenancy', amount: 199, mode: 'exact' }],
    goodToKnow: [
      'A one-time fee per tenancy: there is no monthly charge.',
      'Tenancy rules in England changed on 1 May 2026 under the Renters\' Rights Act. Tell us the property location so the agreement fits the rules that apply.',
      'Since 1 May 2026, new tenants in England must be given specific written information before the tenancy is agreed.',
    ],
    faqs: [
      {
        q: 'Is this legal advice?',
        a: 'No. It is a document check and preparation service. For legal advice on a specific problem, see our legal services.',
      },
      {
        q: 'Does it cover Scotland and Wales?',
        a: 'Tenancy law differs in each part of the UK. Tell us the property location in your request and we will confirm what we can prepare.',
      },
    ],
    related: ['referencing-service', 'rent-guarantee', 'inventory-handover'],
  },
  {
    id: 'eviction-notice',
    category: 'legal',
    name: 'Eviction Notice',
    short: 'Eviction notice',
    tagline: 'Correct service of an eviction notice to end a tenancy.',
    price: null,
    priceText: 'Price on request',
    titleName: 'Eviction Notice Service',
    whatItIs:
      'A formal notice to end a tenancy, most commonly where the tenant has fallen into rent arrears or broken the terms. We help you serve the notice correctly so it stands up if the matter goes further. Notices have strict rules about form, content and timing, and mistakes can mean starting again.',
    forAgents:
      'When a landlord client needs a notice served and your team does not have the time or the know-how, hand it to us.',
    forLandlords:
      'A defective notice can cost months. Getting the notice right first time is the cheapest part of the process.',
    included: ['Help serving an eviction notice to end a tenancy (England)'],
    pricing: [{ label: 'Serving the notice', text: 'Price on request' }],
    goodToKnow: [
      'In England the Renters\' Rights Act has changed how possession works, including the end of Section 21 no-fault notices, so notices now rely on the grounds in Section 8.',
      'Any court action or legal representation is arranged through our legal services and charged separately.',
      'This page is general information, not legal advice.',
    ],
    faqs: [
      {
        q: 'How much does it cost?',
        a: 'It depends on the case. Send us the details and we will give you a clear quote before any work begins.',
      },
      {
        q: 'Do you cover Scotland, Wales and Northern Ireland?',
        a: 'This service is for England. Possession rules differ elsewhere in the UK.',
      },
    ],
    related: ['legal-services', 'rent-guarantee'],
  },
  {
    id: 'legal-services',
    category: 'legal',
    name: 'Legal Services',
    short: 'Legal services',
    tagline: 'Full legal support for evictions, arrears and disputes.',
    price: null,
    priceText: 'Price on request',
    titleName: 'Landlord Legal Services',
    whatItIs:
      'For more serious situations, such as evictions, rent arrears recovery or disputes, legal support is available through our legal partners. Pricing is quoted per case depending on what is involved, and you receive a clear quote before any work begins.',
    forAgents:
      'A route to legal support for landlord clients, without building your own panel of solicitors.',
    forLandlords:
      'When it has gone beyond a polite reminder, you need a clear plan and a clear price.',
    included: ['Eviction, rent-arrears and wider legal support'],
    pricing: [{ label: 'Cost', text: 'Quoted per case' }],
    goodToKnow: [
      'You receive a quote based on your specific situation before any work begins.',
      'Services are provided by our legal partners, not by Landlord Help itself.',
    ],
    faqs: [
      {
        q: 'What kinds of problems can you help with?',
        a: 'Evictions, rent arrears recovery and wider disputes between landlord and tenant. Tell us what has happened in your request and we will say what is possible.',
      },
      {
        q: 'Will I know the cost up front?',
        a: 'Yes. You receive a quote based on your situation before any work begins.',
      },
    ],
    related: ['eviction-notice', 'rent-guarantee'],
  },
  // ---------------------------------------------------------------- insurance
  {
    id: 'rent-guarantee',
    category: 'insurance',
    name: 'Rent Guarantee Insurance (RGI)',
    short: 'Rent guarantee insurance',
    tagline: 'Up to 12 months of unpaid rent covered, plus legal costs.',
    price: 275,
    unit: 'per 12 months',
    titleName: 'Rent Guarantee Insurance',
    popular: false,
    whatItIs:
      'Rent Guarantee Insurance protects your income if a tenant stops paying. It covers up to 12 months of unpaid rent and the legal costs of recovering possession, so a non-paying tenant does not leave you out of pocket.',
    forAgents:
      'A product you can put in front of landlords at the point of referencing, with one price per policy.',
    forLandlords:
      'Rent is your income. If a tenant stops paying, you still have the mortgage, bills and legal process to cover.',
    included: [
      'Cover for up to 12 months of unpaid rent',
      'Cover for the associated legal expenses',
      'A legal helpline for the duration of the policy',
    ],
    pricing: [{ label: '12-month policy', amount: 275, mode: 'exact' }],
    goodToKnow: [
      'Only available after a tenant has passed referencing.',
      'The tenant must have UK-based income, or a UK-based guarantor, to qualify.',
      'This is an insurance product. Read the policy wording for limits, excesses and exclusions before you buy.',
    ],
    faqs: [
      {
        q: 'Do I need referencing first?',
        a: 'Yes. Cover is only available after the tenant has passed referencing. You can order referencing from us at the same time.',
      },
      {
        q: 'What does it cover?',
        a: 'Up to 12 months of unpaid rent and the associated legal costs, subject to the policy wording.',
      },
      {
        q: 'Can I see the policy before I commit?',
        a: 'Ask in your request and we will send the policy wording.',
      },
    ],
    related: ['referencing-service', 'eviction-notice', 'legal-services'],
  },
  {
    id: 'building-contents',
    category: 'insurance',
    name: 'Buildings and Contents Insurance',
    short: 'Landlord insurance',
    tagline: 'Specialist landlord cover for the building and its contents.',
    price: null,
    priceText: 'Price on request',
    titleName: 'Landlord Buildings and Contents Insurance',
    whatItIs:
      'Specialist landlord insurance covering the building and any contents you provide against risks such as theft, fire, storm and flood, with loss of rent and public liability cover included. Cover depends on the property, so it is priced by quote.',
    forAgents:
      'Offer landlord clients a route to cover without becoming an insurance broker yourself.',
    forLandlords:
      'A standard home insurance policy usually will not cover a let property. Landlord cover is built for the risks of renting.',
    included: ['Cover against theft, fire, storm and flood', 'Loss of rent cover', 'Public liability cover'],
    pricing: [{ label: 'Cost', text: 'Quote-based' }],
    goodToKnow: [
      'The premium depends on your property and the level of cover you choose. Tell us about the property and we will arrange a quote.',
      'This is an insurance product. Read the policy wording for limits, excesses and exclusions before you buy.',
    ],
    faqs: [
      {
        q: 'How is the price worked out?',
        a: 'Premiums depend on the property, its location and the level of cover. You get a tailored quote.',
      },
      {
        q: 'Does it include contents I provide?',
        a: 'Contents you provide with a furnished let can be covered. Tell us what you supply when you ask for an estimate.',
      },
    ],
    related: ['rent-guarantee', 'eicr', 'gas-safety'],
  },
]

// ------------------------------------------------------------------ helpers

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id)
}

export function getService(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id)
}

export function servicesIn(category: CategoryId): Service[] {
  return SERVICES.filter((s) => s.category === category)
}

export function categoryOf(service: Service): Category {
  return getCategory(service.category) as Category
}

export function servicePath(service: Service): string {
  return `/services/${service.category}/${service.id}`
}

/** True when the headline price is only a starting point: a "from" price, or one with extras added on top. */
export function startsAt(service: Service): boolean {
  return Boolean(service.from) || service.pricing.some((l) => l.mode === 'add')
}

/** Headline price text for a service, for example "from £70" or "Price on request". */
export function headlinePrice(service: Service): string {
  if (service.price === null) return service.priceText ?? 'Price on request'
  const v = formatGBP(service.price)
  // Non-breaking space, so "from" never sits on a different line to the figure.
  return `${startsAt(service) ? 'from\u00a0' : ''}${v}${service.unit ? ` ${service.unit}` : ''}`
}

export function serviceTitle(service: Service): string {
  const price =
    service.price === null
      ? service.priceText ?? 'Price on request'
      : `${startsAt(service) ? 'From ' : ''}${formatGBP(service.price)}${service.unit ? ` ${service.unit}` : ''}`
  // Search results cut titles off at about 60 characters, so a long one leaves the site name out.
  const title = `${service.titleName} | ${price}`
  return title.length > 47 ? title : `${title} | Landlord Help`
}
