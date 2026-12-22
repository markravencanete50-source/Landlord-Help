// In-depth content for each service page: why it matters, the process, preparation, results and official sources.
// Facts were checked against the linked sources on REVIEWED_ON. Law is for England unless stated.
// When a rule changes, update the text here, the source link and REVIEWED_ON.

import type { Faq } from './services'

export const REVIEWED_ON = { iso: '2026-12-22', text: '22 December 2026' }

export type Source = { label: string; url: string }
export type Point = { t: string; d: string }

export type ServiceDepth = {
  /** At a glance: short label and value pairs. */
  facts: [string, string][]
  why: { intro: string[]; points: Point[] }
  process: Point[]
  prepare: string[]
  result: { title: string; intro: string; points: Point[] }
  faqs: Faq[]
  sources: Source[]
}

export const SOURCES = {
  gasLandlords: { label: 'HSE: gas safety for landlords', url: 'https://www.hse.gov.uk/gas/landlords/index.htm' },
  gasFaq: { label: 'HSE: landlords and gas safety questions', url: 'https://www.hse.gov.uk/gas/domestic/faqlandlord.htm' },
  gasRecord: { label: 'HSE: the gas safety record', url: 'https://www.hse.gov.uk/gas/landlords/gassaferecord.htm' },
  electrical: {
    label: 'GOV.UK: electrical safety standards in rented homes',
    url: 'https://www.gov.uk/government/publications/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance/electrical-safety-standards-in-the-private-and-social-rented-sectors-guidance',
  },
  pat: { label: 'HSE: portable appliance testing questions', url: 'https://www.hse.gov.uk/electricity/faq-portable-appliance-testing.htm' },
  epc: { label: 'GOV.UK: Energy Performance Certificates', url: 'https://www.gov.uk/buy-sell-your-home/energy-performance-certificates' },
  mees: {
    label: 'GOV.UK: minimum energy efficiency standard for landlords',
    url: 'https://www.gov.uk/guidance/domestic-private-rented-property-minimum-energy-efficiency-standard-landlord-guidance',
  },
  safety: { label: 'GOV.UK: landlord safety responsibilities', url: 'https://www.gov.uk/private-renting/your-landlords-safety-responsibilities' },
  register: {
    label: 'GOV.UK: register your rental property',
    url: 'https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords',
  },
  rra: {
    label: "GOV.UK: guide to the Renters' Rights Act",
    url: 'https://www.gov.uk/government/publications/guide-to-the-renters-rights-act/guide-to-the-renters-rights-act',
  },
  written: {
    label: 'GOV.UK: written information you need to give your tenant',
    url: 'https://www.gov.uk/assured-tenancy-agreements-a-guide-for-landlords/written-information-you-need-to-give-to-your-tenant',
  },
  notice: { label: 'GOV.UK: giving notice to evict tenants', url: 'https://www.gov.uk/evicting-tenants/giving-notice-to-evict-tenants' },
  rentIncrease: { label: 'GOV.UK: rent increases', url: 'https://www.gov.uk/assured-periodic-tenancies-tenants/rent-increases' },
  advance: {
    label: 'GOV.UK: rent in advance and deposits',
    url: 'https://www.gov.uk/assured-periodic-tenancies-tenants/rent-in-advance-and-deposits',
  },
  deposit: { label: 'GOV.UK: tenancy deposit protection', url: 'https://www.gov.uk/tenancy-deposit-protection' },
  fees: { label: 'GOV.UK: Tenant Fees Act', url: 'https://www.gov.uk/government/collections/tenant-fees-act' },
  rightToRent: { label: 'GOV.UK: check a tenant can rent', url: 'https://www.gov.uk/check-tenant-right-to-rent-documents' },
  rightToRentFines: { label: 'GOV.UK: penalties for illegal renting', url: 'https://www.gov.uk/penalties-illegal-renting' },
  tdsStats: {
    label: 'NRLA and TDS: what 2025 taught us about deposit disputes',
    url: 'https://www.nrla.org.uk/news/what-2025-taught-us-about-deposit-disputes',
  },
  mydeposits: { label: 'mydeposits: deposit disputes and evidence', url: 'https://www.mydeposits.co.uk/?p=8279' },
} satisfies Record<string, Source>

const S = SOURCES

export const SERVICE_DEPTH: Record<string, ServiceDepth> = {
  'inventory-handover': {
    facts: [
      ['Legal requirement', 'No, but it is the main evidence in a deposit dispute'],
      ['When to book', 'Before the tenant moves in'],
      ['Who carries it out', 'An independent inventory clerk'],
      ['Who pays', 'The landlord or agent, never the tenant'],
    ],
    why: {
      intro: [
        'A deposit belongs to the tenant until you can show otherwise. If you want to keep any of it at the end of the tenancy, it is your job to prove the claim, and the adjudicator decides on written evidence only. They never visit the property.',
        'That means the outcome of a dispute in two years is largely decided on move-in day, by how well the starting condition was recorded.',
      ],
      points: [
        { t: 'Disputes are usually about condition', d: 'Cleaning featured in 54% of Tenancy Deposit Scheme disputes in 2024 to 2025, damage in 49% and redecoration in 31%. All three depend on showing how the property started.' },
        { t: 'No evidence usually means no deduction', d: 'Where a landlord cannot prove the claim, the adjudicator returns the money to the tenant.' },
        { t: 'It is fair to both sides', d: 'A clear record protects the tenant from being blamed for marks that were already there, so there is less to argue about.' },
      ],
    },
    process: [
      { t: 'Tell us about the property', d: 'Send the address, number of bedrooms, whether it is furnished and the move-in date.' },
      { t: 'We confirm the price and date', d: 'The inventory is best done when the property is clean, empty of the last tenant and ready to let.' },
      { t: 'The clerk records the property', d: 'Room by room: walls, floors, fittings, furniture, cleanliness and meter readings, with photographs.' },
      { t: 'The handover on move-in day', d: 'The clerk meets the tenant, shows them the stop tap, fuse board, gas shut-off and heating controls, and hands over the keys.' },
      { t: 'Signed and stored', d: 'Signatures are captured digitally, so there is a dated record both sides have agreed.' },
    ],
    prepare: [
      'Finish cleaning, repairs and decorating first. The report should show the standard you expect back.',
      'Leave manuals, keys and fobs in the property, and count them.',
      'Make sure the gas, electricity and water are on.',
      'List any items you are leaving behind, such as white goods or furniture.',
    ],
    result: {
      title: 'What you receive and how to use it',
      intro: 'You get a dated digital report with photographs. It only protects you if you use it properly.',
      points: [
        { t: 'Give the tenant a copy', d: 'Ask them to raise anything they disagree with straight away, and keep their comments with the report.' },
        { t: 'Keep it with the tenancy file', d: 'You will need it for inspections, the check-out and any deposit claim.' },
        { t: 'Compare at the end', d: 'A check-out report written against the same inventory shows exactly what changed.' },
      ],
    },
    faqs: [
      { q: 'Can I do my own inventory?', a: 'Yes. There is no rule against it. An independent, dated and photographed report carries more weight because the person who wrote it has nothing to gain from the outcome.' },
      { q: 'What if the tenant refuses to sign?', a: 'Send them the report with a clear date to reply by, and keep proof that you sent it. That shows they had the chance to disagree.' },
    ],
    sources: [S.tdsStats, S.mydeposits, S.deposit, S.fees],
  },
  'check-out': {
    facts: [
      ['Legal requirement', 'No, but needed to support deposit deductions'],
      ['When to book', 'For the day the tenant leaves, or as soon as possible after'],
      ['Works best with', 'The original check-in inventory'],
      ['Who pays', 'The landlord or agent, never the tenant'],
    ],
    why: {
      intro: [
        'The check-out report is the second half of the evidence. The inventory shows how the property started. The check-out shows how it ended. A deposit scheme needs both to see what changed.',
        'Timing matters too. If a week passes, or a new tenant moves in, it becomes much harder to show who caused the damage.',
      ],
      points: [
        { t: 'It separates damage from wear', d: 'Landlords are responsible for fair wear and tear. Faded paint or lightly flattened carpet is normal. Burns, deep stains and tears usually justify a deduction.' },
        { t: 'It stops over-claiming', d: 'You cannot end up better off than before. An adjudicator takes the age and expected life of an item into account, so an old carpet is not replaced at full price.' },
        { t: 'It settles most cases early', d: 'When both sides can see the same photographs, there is usually much less left to argue about.' },
      ],
    },
    process: [
      { t: 'Send the details', d: 'Give us the address, the move-out date and a copy of the check-in inventory if you have one.' },
      { t: 'We confirm the price and time', d: 'Ideally after the tenant has removed their belongings and before anyone cleans or repairs.' },
      { t: 'The clerk inspects the property', d: 'Each room is compared with the starting condition, with photographs, meter readings and a note of keys returned.' },
      { t: 'You receive the report', d: 'It lists what has changed, so you can decide what is fair to claim.' },
    ],
    prepare: [
      'Remind the tenant in writing what they need to do: cleaning, rubbish, garden and keys.',
      'Find the signed check-in inventory and any inspection reports.',
      'Do not clean, repair or redecorate until the report is finished.',
      'Tell us about any repairs the tenant reported during the tenancy.',
    ],
    result: {
      title: 'What to do with the report',
      intro: 'Move quickly while the facts are fresh, and keep the discussion in writing.',
      points: [
        { t: 'Agree deductions with the tenant', d: 'Share the report, set out each amount and explain how you worked it out.' },
        { t: 'Back up the cost', d: 'Schemes look for invoices or quotes from independent contractors, not estimates.' },
        { t: 'Return the rest', d: 'Once you both agree the amount, the deposit must be returned within 10 days.' },
      ],
    },
    faqs: [
      { q: 'Should the tenant be there?', a: 'They can be, but they do not have to be. The report records the condition of the property, not a negotiation, and you can share it with them afterwards.' },
      { q: 'What counts as fair wear and tear?', a: 'The gradual change you would expect from normal living. Schemes look at how long the tenancy lasted, how many people lived there, and the age and quality of the item.' },
    ],
    sources: [S.mydeposits, S.tdsStats, S.deposit],
  },
  'check-comparison': {
    facts: [
      ['Best used when', 'The tenant disputes a deposit deduction'],
      ['What we need', 'The check-in inventory and check-out report'],
      ['Site visit', 'Not needed. It is prepared from the reports'],
      ['Decided by', 'The deposit scheme, on written evidence'],
    ],
    why: {
      intro: [
        'Two long reports do not make a case on their own. An adjudicator has to find the same wall, carpet or worktop in both, and decide whether it changed. If that is hard to follow, a fair claim can fail.',
        'A comparison does that work for them. It puts the start and end condition side by side, item by item, with the photographs that prove it.',
      ],
      points: [
        { t: 'The landlord has to prove the claim', d: 'The scheme decides on the balance of probabilities, and money goes back to the tenant if the evidence falls short.' },
        { t: 'Clear evidence encourages agreement', d: 'Many disagreements end when the change is shown plainly, before a formal dispute starts.' },
        { t: 'It keeps claims realistic', d: 'Setting items out by age and condition shows which deductions are worth pursuing and which are normal wear.' },
      ],
    },
    process: [
      { t: 'Send the documents', d: 'The check-in inventory, the check-out report, any inspection reports and the tenancy agreement.' },
      { t: 'We confirm we can work from them', d: 'If the reports are too thin to compare, we tell you before starting.' },
      { t: 'We match each item', d: 'Changes are marked with the start and end photographs, and anything that was already there is noted.' },
      { t: 'You receive an evidence pack', d: 'Ready to send to the tenant, or to submit to your deposit scheme.' },
    ],
    prepare: [
      'Gather both reports in their original form, with photographs.',
      'Add invoices or quotes for the work you are claiming.',
      'Include messages with the tenant about the issue.',
      'Note the age of any item you want to replace.',
    ],
    result: {
      title: 'How the evidence is used',
      intro: 'The comparison supports your claim. The decision is always made by the deposit scheme.',
      points: [
        { t: 'Try to agree first', d: 'Send the comparison to the tenant with your proposed figures.' },
        { t: 'Use the free dispute service', d: 'If you cannot agree, the scheme protecting the deposit can review the evidence from both sides.' },
        { t: 'Submit it all at once', d: 'Send everything that supports each deduction, because the adjudicator can only use what is provided.' },
      ],
    },
    faqs: [
      { q: 'What do adjudicators look for?', a: 'The tenancy agreement, a detailed signed inventory, the check-out report, dated photographs, invoices or quotes, and any messages about the problem.' },
      { q: 'Is it worth it for a small deduction?', a: 'Not always. If the amount is close to the cost of the comparison, it may be better to agree a figure with the tenant.' },
    ],
    sources: [S.mydeposits, S.tdsStats, S.deposit],
  },
  'mid-tenancy-inspection': {
    facts: [
      ['Legal requirement', 'No fixed frequency, but you must keep the home in repair'],
      ['Common interval', 'Every 6 to 12 months'],
      ['Notice to the tenant', 'Reasonable notice, normally at least 24 hours in writing'],
      ['Who carries it out', 'A clerk, in person'],
    ],
    why: {
      intro: [
        'Most expensive repairs start small. A slow leak under a sink, a blocked extractor or a patch of condensation costs little to fix early and a great deal once it has spread.',
        'Tenancies in England are now open-ended, so a tenant may stay for years without a natural point for you to look at the property. Planned inspections replace that checkpoint.',
      ],
      points: [
        { t: 'You have a duty to repair', d: 'Landlords must keep the structure, heating, water, gas, electrics and sanitation in repair, and the home fit to live in. You can only fix what you know about.' },
        { t: 'It gives you a dated record', d: 'If a dispute reaches a deposit scheme or a court, regular reports show what was raised and when.' },
        { t: 'It keeps good tenants', d: 'A visit is also a chance for the tenant to mention problems they have been putting up with.' },
      ],
    },
    process: [
      { t: 'Request the visit', d: 'Send the address, tenant contact details and anything you want checked.' },
      { t: 'Access is agreed', d: 'The tenant is given proper notice and a time that works. Nobody enters without agreement.' },
      { t: 'The clerk walks the property', d: 'Condition, cleanliness, signs of damp or leaks, smoke and carbon monoxide alarms, and the outside space where there is one.' },
      { t: 'You receive the report', d: 'Written notes and photographs, with anything needing action made clear.' },
    ],
    prepare: [
      'Tell the tenant why the visit is happening. It is a check on the property, not on how they live.',
      'Send us the last report or inventory so changes can be spotted.',
      'List any repairs already reported.',
      'Have a plan for who will arrange any work that comes out of it.',
    ],
    result: {
      title: 'Acting on the report',
      intro: 'An inspection is only useful if something happens afterwards.',
      points: [
        { t: 'Fix hazards first', d: 'Deal with leaks, electrical faults, damp and missing alarms before anything cosmetic.' },
        { t: 'Write to the tenant', d: 'Confirm what you will repair, and politely raise anything they need to put right.' },
        { t: 'Keep the report', d: 'File it with the inventory. It becomes part of the evidence at check-out.' },
      ],
    },
    faqs: [
      { q: 'What if the tenant refuses access?', a: 'Do not enter without permission unless there is a genuine emergency. Offer other times, keep a written record of each attempt, and take advice if refusals continue.' },
      { q: 'Is this the same as a gas or electrical check?', a: 'No. Those are legal safety checks carried out by qualified engineers. An inspection looks at general condition and upkeep.' },
    ],
    sources: [S.written, S.safety, S.mydeposits],
  },
  'virtual-inspection': {
    facts: [
      ['Site visit', 'None. The tenant takes the photographs'],
      ['Best for', 'Lower-risk tenancies and gaps between full visits'],
      ['Not suitable for', 'Suspected damage, damp or safety concerns'],
      ['Notice', 'No appointment or access needed'],
    ],
    why: {
      intro: [
        'Many landlords inspect less often than they mean to, because every visit needs travel, notice and an agreed time. A virtual inspection removes most of that effort, so small problems still get seen.',
        'It works on trust, so it is best used alongside in-person visits and not in place of them.',
      ],
      points: [
        { t: 'It keeps a regular record', d: 'Dated photographs between full visits help show when a problem first appeared.' },
        { t: 'It suits tenants', d: 'They can do it when it is convenient, with no stranger in their home.' },
        { t: 'It shows where to look', d: 'If a photograph raises a question, you can send someone to that property and not to all of them.' },
      ],
    },
    process: [
      { t: 'Send the property details', d: 'We need the address and the tenant’s contact details.' },
      { t: 'The tenant gets a link', d: 'Our online portal guides them through each room and what to photograph.' },
      { t: 'They upload the pictures', d: 'There is no appointment, so they can do it in their own time.' },
      { t: 'We review and report', d: 'You receive a short report that flags anything needing attention.' },
    ],
    prepare: [
      'Let the tenant know to expect a message from us, so they do not ignore it.',
      'Explain that it saves them an in-person visit.',
      'Tell us about any rooms or issues you want covered.',
    ],
    result: {
      title: 'What happens next',
      intro: 'Treat the report as an early warning, not a full survey.',
      points: [
        { t: 'Nothing found', d: 'File the report and plan the next in-person visit.' },
        { t: 'Something flagged', d: 'Contact the tenant, or book a mid-tenancy inspection so it can be seen properly.' },
        { t: 'Not completed', d: 'We tell you, so you can chase or switch to a visit.' },
      ],
    },
    faqs: [
      { q: 'How often should I use it?', a: 'A common pattern is one in-person visit a year with a virtual inspection between visits. Choose what suits the property and the tenant.' },
      { q: 'Can it be used as evidence?', a: 'Dated photographs help, but they only show what the tenant chose to photograph. An independent report is stronger for a deposit dispute.' },
    ],
    sources: [S.written, S.mydeposits],
  },
  'portal-advertising': {
    facts: [
      ['Where it appears', 'Zoopla, OnTheMarket and the House of Lettings website'],
      ['Cost', 'One set-up fee, nothing monthly'],
      ['Needed first', 'A valid EPC, or one already ordered'],
      ['Rent rule', 'You cannot invite or accept more than the advertised rent'],
    ],
    why: {
      intro: [
        'Private landlords cannot usually list on the main portals themselves. Those sites take adverts from agents, so a landlord working alone can miss the places where most tenants are looking.',
        'The advert is also a legal document of sorts. What it says about rent, and who it appears to welcome, now has rules attached.',
      ],
      points: [
        { t: 'The rent has to be right first time', d: 'Landlords and agents must not ask for or accept offers above the advertised rent. Price it too low and you cannot let bidding correct it.' },
        { t: 'Blanket bans are not allowed', d: 'It is unlawful to discriminate against applicants because they receive benefits or have children. Avoid phrases such as "no DSS" or "no kids".' },
        { t: 'Empty weeks cost more than adverts', d: 'At £1,200 a month, each empty week costs about £277. Better reach usually pays for itself quickly.' },
      ],
    },
    process: [
      { t: 'Send the property details', d: 'Address, rent, deposit, available date, bedrooms, furnishing and any photographs you have.' },
      { t: 'We check the essentials', d: 'That includes the EPC, the rent figure and anything that could mislead a tenant.' },
      { t: 'We write the advert', d: 'A clear description covering what tenants ask about first.' },
      { t: 'It goes live', d: 'The property is listed on the portals and enquiries are passed to you.' },
      { t: 'You choose what happens next', d: 'Handle viewings yourself, or add accompanied viewings and referencing.' },
    ],
    prepare: [
      'Check your EPC is valid and rated E or above.',
      'Look at similar homes nearby to set a realistic rent.',
      'Decide your view on pets. You must consider each request and cannot refuse unreasonably.',
      'Book photographs before the advert goes live, not after.',
    ],
    result: {
      title: 'From enquiry to tenancy',
      intro: 'A good advert brings enquiries. These steps turn them into a secure let.',
      points: [
        { t: 'Shortlist fairly', d: 'Use the same questions for everyone: move date, household, income and pets.' },
        { t: 'Hold viewings', d: 'In person where possible, so both sides know what they are agreeing to.' },
        { t: 'Reference before you commit', d: 'Check every adult, and carry out right to rent checks before the tenancy starts.' },
      ],
    },
    faqs: [
      { q: 'Can I take a holding deposit?', a: 'Yes, up to one week’s rent. It is one of the few payments allowed before a tenancy starts.' },
      { q: 'Can I ask for several months’ rent up front?', a: 'No. In England you cannot ask for or accept rent before the tenancy agreement is signed, and only one month’s rent can be taken before the tenancy begins.' },
    ],
    sources: [S.rra, S.advance, S.epc],
  },
  'photos-floorplans': {
    facts: [
      ['What you get', 'Edited photographs and a floor plan'],
      ['When to book', 'Once the property is clean and before you advertise'],
      ['Best paired with', 'Portal advertising or a video tour'],
      ['Price depends on', 'Property size and location'],
    ],
    why: {
      intro: [
        'Tenants compare homes on a phone, in seconds, before they read a word. Dark or cluttered pictures lose people who might have loved the property.',
        'A floor plan answers the questions photographs cannot: will the bed fit, is the second bedroom usable, and how do the rooms connect?',
      ],
      points: [
        { t: 'Better enquiries', d: 'People who have seen clear pictures and a layout arrive knowing what to expect.' },
        { t: 'Fewer wasted viewings', d: 'Anyone the layout does not suit can rule it out before you both make the trip.' },
        { t: 'You can use them again', d: 'If the property does not change much, the same set can work for the next let.' },
      ],
    },
    process: [
      { t: 'Send the details', d: 'Address, number of bedrooms, whether it is occupied and how we get in.' },
      { t: 'We confirm the price and date', d: 'The final price depends on the size and location.' },
      { t: 'The visit', d: 'Main rooms, kitchen, bathroom and outside are photographed, and the rooms are measured for the plan.' },
      { t: 'Editing and delivery', d: 'Pictures are corrected for light and straightened, then sent to you digitally with the floor plan.' },
    ],
    prepare: [
      'Clean the kitchen and bathroom thoroughly. They get the closest look.',
      'Clear worktops, bins, washing and personal items.',
      'Open curtains and replace any dead light bulbs.',
      'Move cars and wheelie bins away from the front.',
      'If tenants are still living there, agree the visit and what will be shown.',
    ],
    result: {
      title: 'Using your photographs',
      intro: 'The order of the pictures matters almost as much as the pictures.',
      points: [
        { t: 'Lead with the best room', d: 'Usually the living room, kitchen or a bright exterior, not the hallway.' },
        { t: 'Show it honestly', d: 'Pictures should match what a tenant will see. Misleading adverts waste time and damage trust.' },
        { t: 'Do not rely on them for the inventory', d: 'Marketing photographs show the property at its best. An inventory records its actual condition.' },
      ],
    },
    faqs: [
      { q: 'Can you photograph a home with tenants in it?', a: 'Yes, with their agreement. Their belongings and privacy need respecting, so agree the time and what will appear in the pictures.' },
      { q: 'Are the floor plan measurements exact?', a: 'They are a guide to layout and size for marketing. Tenants should measure for furniture themselves.' },
    ],
    sources: [S.rra],
  },
  'video-tour': {
    facts: [
      ['What you get', 'A filmed and edited walk-through'],
      ['Best for', 'Tenants moving from another area, and busy listings'],
      ['When to book', 'With your photographs, once the property is ready'],
      ['Does it replace viewings?', 'No, but it filters them'],
    ],
    why: {
      intro: [
        'Photographs show rooms. A video shows how the home feels to move through: the light, the space between rooms and the view from the window.',
        'It is most useful when tenants cannot easily visit, such as people relocating for work or students arriving from another city.',
      ],
      points: [
        { t: 'Serious viewers only', d: 'People who still want to visit after watching the whole tour are more likely to apply.' },
        { t: 'Less disruption', d: 'If the current tenant is still living there, fewer viewings means fewer interruptions for them.' },
        { t: 'Open all hours', d: 'Tenants can look round in the evening or at the weekend without anyone opening the door.' },
      ],
    },
    process: [
      { t: 'Book the tour', d: 'Send the address and access details. Say if you want photographs in the same visit.' },
      { t: 'We confirm the date', d: 'Daylight makes a big difference, so we aim for a suitable time of day.' },
      { t: 'Filming', d: 'A steady walk-through of the main rooms, in the order a visitor would see them.' },
      { t: 'Editing and delivery', d: 'You receive a finished video, ready to add to the listing or send to enquirers.' },
    ],
    prepare: [
      'Prepare the property as you would for photographs.',
      'Turn on lights and open internal doors.',
      'Switch off televisions and keep pets out of the way.',
      'Remove anything personal, including post and family pictures.',
    ],
    result: {
      title: 'Getting the most from it',
      intro: 'Send the video early in the conversation, before you offer a viewing.',
      points: [
        { t: 'Add it to the advert', d: 'Check the portal you use for its video format and rules.' },
        { t: 'Reply with it', d: 'Send the link when someone enquires, and ask whether they would still like to visit.' },
        { t: 'Still offer a real viewing', d: 'Tenants should have the chance to see the property before signing.' },
      ],
    },
    faqs: [
      { q: 'How long is the video?', a: 'Long enough to show the whole property without padding. It depends on the size of the home.' },
      { q: 'Can I use it again for the next let?', a: 'Yes, as long as the property still looks the same. Film again after decorating or changing the furniture.' },
    ],
    sources: [S.rra],
  },
  'accompanied-viewings': {
    facts: [
      ['Who attends', 'Someone meets applicants on your behalf'],
      ['Best for', 'Landlords who live away and agents who need cover'],
      ['Price depends on', 'Location and number of viewings'],
      ['Not included', 'Referencing, which is priced per applicant'],
    ],
    why: {
      intro: [
        'Good applicants often view several homes in a day and take the first that suits. If nobody can open the door until the weekend, you may lose them.',
        'Viewings are also where problems begin. An offhand answer about pets, children or benefits can lead to a complaint, so it matters who does them.',
      ],
      points: [
        { t: 'Shorter empty periods', d: 'Viewings can go ahead when applicants are free, not only when you are.' },
        { t: 'Consistent and fair', d: 'Every applicant is shown the same property and asked the same things.' },
        { t: 'Useful feedback', d: 'If several people raise the same concern, you know what to fix or whether the rent is right.' },
      ],
    },
    process: [
      { t: 'Send the details', d: 'Address, keys and access, the times that suit, and what you want applicants to know.' },
      { t: 'We confirm the price', d: 'It depends on the location and how many viewings you expect.' },
      { t: 'Viewings take place', d: 'Applicants are met at the property and shown round.' },
      { t: 'You get the feedback', d: 'We pass back interest, questions and comments so you can decide who to take forward.' },
    ],
    prepare: [
      'Give any current tenant proper notice of each viewing and respect their time.',
      'Make sure the property is clean, lit and warm.',
      'Tell us the rent, deposit, bills, parking and available date.',
      'Explain anything that might come up, such as planned repairs.',
    ],
    result: {
      title: 'After the viewings',
      intro: 'Move quickly with the right applicant, but do not skip the checks.',
      points: [
        { t: 'Choose fairly', d: 'Decide on affordability and suitability. Do not turn people away because they have children or receive benefits.' },
        { t: 'Reference every adult', d: 'Include any guarantor.' },
        { t: 'Do not accept a higher bid', d: 'Taking more than the advertised rent is not allowed in England, even if the applicant offers it.' },
      ],
    },
    faqs: [
      { q: 'Can you do viewings while a tenant still lives there?', a: 'Yes, if the tenant agrees and has been given reasonable notice.' },
      { q: 'Will you choose the tenant for me?', a: 'No. We show the property and pass back what we learn. The decision is yours.' },
    ],
    sources: [S.rra],
  },
  'referencing-service': {
    facts: [
      ['Legal requirement', 'No, but usually needed for rent guarantee cover'],
      ['Who to reference', 'Every adult tenant and any guarantor'],
      ['Typical timing', 'Initial report in 24 hours, full report in about 3 working days'],
      ['Who pays', 'The landlord or agent. Tenants cannot be charged'],
    ],
    why: {
      intro: [
        'Choosing the tenant is now the most important decision in a let. Section 21 has ended in England, so you cannot simply bring a tenancy to a close because it is not working out. You need a legal ground and, usually, a court.',
        'The figures explain why this matters. On the main arrears ground, a tenant must owe at least three months’ rent before you can give notice, and that notice is four weeks. Court time comes on top.',
      ],
      points: [
        { t: 'You cannot fall back on rent up front', d: 'Asking a weaker applicant for six months’ rent in advance is no longer allowed. The reference has to do that job.' },
        { t: 'It treats applicants equally', d: 'The same affordability test for everyone helps you show that a decision was fair.' },
        { t: 'It opens the door to insurance', d: 'Rent guarantee cover is only available after a tenant has passed referencing.' },
      ],
    },
    process: [
      { t: 'Tell us who is applying', d: 'Send the name and contact details of each adult and any guarantor, plus the rent.' },
      { t: 'The applicant gives consent', d: 'They complete a short form and provide their employer, landlord and address history.' },
      { t: 'The checks are made', d: 'Credit history, court judgments, identity, income and previous landlord.' },
      { t: 'An initial report arrives', d: 'Usually within 24 hours, so you can see any early concerns.' },
      { t: 'The full report follows', d: 'In around 3 working days, with an affordability rating against the rent.' },
    ],
    prepare: [
      'Ask applicants to have payslips, an employment contract and landlord details ready.',
      'Tell them to be open about past credit problems. Surprises cause more trouble than history.',
      'Agree who will act as guarantor before you start, if one is likely.',
      'Warn them to look out for the referencing email.',
    ],
    result: {
      title: 'Reading the result',
      intro: 'A reference informs your decision. It does not make it for you.',
      points: [
        { t: 'Pass', d: 'Income and history support the rent. Go ahead with the right to rent check and the paperwork.' },
        { t: 'Pass with a guarantor', d: 'Affordability is tight or history is short. A referenced guarantor can cover the gap.' },
        { t: 'Fail', d: 'Ask why before deciding. A recent job change is different from unpaid rent.' },
      ],
    },
    faqs: [
      { q: 'What is the difference between referencing and a right to rent check?', a: 'Referencing asks whether someone can pay and has a good history. A right to rent check confirms they are allowed to rent in England. The second is required by law for every adult, even those not named on the agreement.' },
      { q: 'What happens if I skip the right to rent check?', a: 'The civil penalty for tenants in rented accommodation is up to £10,000 each for a first breach and up to £20,000 for repeat breaches.' },
      { q: 'Can I refuse someone because they receive benefits?', a: 'Not for that reason. You can still check whether the rent is affordable, using the same test for everyone.' },
    ],
    sources: [S.rra, S.advance, S.rightToRent, S.rightToRentFines, S.fees],
  },
  'gas-safety': {
    facts: [
      ['Legal requirement', 'Yes, for every let home with gas'],
      ['How often', 'Every 12 months'],
      ['Who can do it', 'A Gas Safe registered engineer only'],
      ['Tenant’s copy', 'Within 28 days, or before a new tenant moves in'],
      ['Keep records for', 'At least 2 years'],
    ],
    why: {
      intro: [
        'A faulty boiler, cooker or blocked flue can release carbon monoxide. It has no smell or colour, and it can kill. The annual check exists to catch the fault before the people living there are harmed.',
        'It is also one of the clearest duties a landlord has. Missing it is a criminal offence and can lead to prosecution, and it can affect your insurance.',
      ],
      points: [
        { t: 'You need it to register the property', d: 'England’s new landlord register asks for evidence of gas safety where the home has a gas supply.' },
        { t: 'There is no grace period', d: 'Once the date passes you are out of compliance, even if an engineer is booked for the next day.' },
        { t: 'Booking early costs you nothing', d: 'Have it done up to two months before it is due and you keep the original renewal date.' },
      ],
    },
    process: [
      { t: 'Tell us what is there', d: 'The address, number of gas appliances, tenant contact details and when the current record expires.' },
      { t: 'We confirm the price and date', d: 'Lead times start from 2 working days, subject to availability.' },
      { t: 'The engineer visits', d: 'They check that each appliance burns correctly, that the flue removes fumes, that there is enough air, and that the safety devices work.' },
      { t: 'Any fault is dealt with', d: 'Unsafe appliances are made safe and explained to you, so repairs can be arranged.' },
      { t: 'You receive the record', d: 'A digital Landlord Gas Safety Record, ready to send to your tenant.' },
    ],
    prepare: [
      'Give the tenant notice and agree a time. They need to be in, or happy for the engineer to enter.',
      'Clear the space around the boiler, meter and cooker.',
      'Check there is credit on a prepayment meter, or the appliances cannot be tested.',
      'Find last year’s record, which helps the engineer.',
    ],
    result: {
      title: 'What the record shows and what to do next',
      intro: 'The record lists every appliance and flue checked, the engineer’s registration number, any defects and the action taken.',
      points: [
        { t: 'Everything is safe', d: 'Send the tenant a copy within 28 days and set a reminder for ten months’ time.' },
        { t: 'A fault is found', d: 'The appliance must not be used until a Gas Safe engineer has repaired it. Keep proof of the repair with the record.' },
        { t: 'The tenant will not allow access', d: 'Write to explain that it is a legal safety check, offer other times and keep copies. The HSE looks for at least three attempts. Never force entry.' },
      ],
    },
    faqs: [
      { q: 'What does CP12 mean?', a: 'It is the old name of the form used by CORGI, the body that came before the Gas Safe Register. The correct name is a Landlord Gas Safety Record, but many people still say CP12.' },
      { q: 'How do I check an engineer is registered?', a: 'Ask to see their Gas Safe ID card. It shows their licence number, expiry date and, on the back, the types of gas work they are qualified for.' },
      { q: 'Do I need to check my tenant’s own gas cooker?', a: 'The annual check covers appliances and flues you provide. You are still responsible for the pipework that supplies the property.' },
    ],
    sources: [S.gasLandlords, S.gasFaq, S.gasRecord, S.safety, S.register],
  },
  epc: {
    facts: [
      ['Legal requirement', 'Yes, before you market a property'],
      ['Valid for', '10 years'],
      ['Minimum rating to let', 'E, unless you register an exemption'],
      ['Maximum penalty', 'Up to £5,000 per property under the minimum standard'],
      ['Who can do it', 'An accredited energy assessor'],
    ],
    why: {
      intro: [
        'You must order an EPC before you advertise a home to let. The rating also decides whether you can let it at all. In England and Wales, a property rated F or G cannot be let unless a valid exemption is registered.',
        'Tenants read the rating too. It tells them roughly how expensive the home will be to heat.',
      ],
      points: [
        { t: 'It is needed for the landlord register', d: 'Registering a rental property in England requires evidence of an EPC.' },
        { t: 'Letting below E is costly', d: 'Councils can fine up to £2,000 for less than three months and up to £4,000 for longer, with a limit of £5,000 per property.' },
        { t: 'The standard may rise', d: 'The government has said it wants as many rented homes as possible at band C by 2030. No C requirement is in force today, but it is worth planning for.' },
      ],
    },
    process: [
      { t: 'Check whether you need one', d: 'Look up the address on the government’s EPC register. If the certificate is under ten years old, you may not need another.' },
      { t: 'Book the assessment', d: 'Send the address, property type, number of bedrooms and access details.' },
      { t: 'The assessor visits', d: 'They record the size, age, walls, loft, windows, heating, hot water and lighting. Nothing is drilled or damaged.' },
      { t: 'The certificate is lodged', d: 'The rating is calculated and added to the national register, and you receive a copy.' },
    ],
    prepare: [
      'Find proof of improvements, such as insulation, window or boiler paperwork. Without evidence, the assessor has to assume the standard for the age of the building.',
      'Make sure they can reach the loft hatch, boiler, meters and every room.',
      'Fit LED bulbs. It is a cheap way to help the rating.',
      'Tell the tenant that photographs will be taken as evidence.',
    ],
    result: {
      title: 'What your rating means',
      intro: 'The certificate gives a rating from A to G and a list of improvements with likely savings.',
      points: [
        { t: 'A to E', d: 'You can let the property. Show the rating to prospective tenants.' },
        { t: 'F or G', d: 'Improve it or register a valid exemption before letting. You are not currently required to spend more than £3,500 including VAT. Most exemptions last five years.' },
        { t: 'Close to a boundary', d: 'Look at the recommendations. Loft insulation, heating controls and draught proofing often make the difference.' },
      ],
    },
    faqs: [
      { q: 'Do I need a new EPC for each tenant?', a: 'No. One certificate covers any number of tenancies for ten years. A new one can be worthwhile if you have made improvements.' },
      { q: 'What if my EPC expires during a tenancy?', a: 'You will need a valid certificate the next time you market the property. Check that you can still show it meets the minimum standard, and renew early if you are close to the limit.' },
    ],
    sources: [S.epc, S.mees, S.register],
  },
  eicr: {
    facts: [
      ['Legal requirement', 'Yes, in privately rented homes in England'],
      ['How often', 'At least every 5 years, or sooner if the report says so'],
      ['Tenant’s copy', 'Within 28 days, or before a new tenant moves in'],
      ['Time to fix faults', '28 days, or less if the report says so'],
      ['Maximum penalty', 'Up to £40,000'],
    ],
    why: {
      intro: [
        'Wiring wears out where nobody can see it. Loose connections, overloaded circuits and missing earthing give little warning before they cause a shock or a fire.',
        'An EICR is the only practical way to know the condition of the fixed wiring. In England it is the law, and councils can impose a penalty of up to £40,000 when landlords do not comply.',
      ],
      points: [
        { t: 'You need it to register the property', d: 'The new landlord register in England asks for evidence of electrical safety.' },
        { t: 'The council can ask for it', d: 'You have 7 days to provide a copy once the local authority asks in writing.' },
        { t: 'Many first reports are now expiring', d: 'The rules began in 2020 and 2021, so a large number of five-year reports are due for renewal. Check your date.' },
      ],
    },
    process: [
      { t: 'Tell us about the property', d: 'Bedrooms, number of fuse boards, circuits if you know them, and the date of the last report.' },
      { t: 'We confirm the price and date', d: 'The base price covers up to 8 circuits and one fuse board. Bedrooms and extra circuits are added.' },
      { t: 'The electrician inspects and tests', d: 'They look at sockets, switches, lights, earthing and the consumer unit, then test each circuit. The power will be off for some of the visit.' },
      { t: 'Findings are coded', d: 'Each problem is given a code that shows how serious it is.' },
      { t: 'You receive the report', d: 'A digital report marked satisfactory or unsatisfactory, with a quote for any work needed.' },
    ],
    prepare: [
      'Warn the tenant that the power will go off for a while, so they can plan around work, freezers and medical equipment.',
      'Clear access to the consumer unit and sockets.',
      'Find the last report and any certificates for recent electrical work.',
      'Allow several hours. Larger or older homes take longer.',
    ],
    result: {
      title: 'What the codes mean',
      intro: 'A report is unsatisfactory if it contains a C1 or a C2.',
      points: [
        { t: 'C1: danger present', d: 'Risk of injury. The electrician may make it safe before leaving.' },
        { t: 'C2: potentially dangerous', d: 'Must be put right within 28 days, or sooner if the report says so.' },
        { t: 'C3: improvement recommended', d: 'Worth doing, but the report can still be satisfactory.' },
        { t: 'FI: further investigation advised', d: 'Something could not be confirmed. It does not fail the report on its own, but you are advised to follow it up.' },
        { t: 'After repairs', d: 'Get written confirmation from the electrician. Send it with the report to the tenant and the council within 28 days of the work being finished.' },
      ],
    },
    faqs: [
      { q: 'Does a new-build or rewired home need an EICR?', a: 'If it has an Electrical Installation Certificate, that covers it until the next inspection is due, normally within five years. The landlord register accepts either document.' },
      { q: 'What if the tenant will not let the electrician in?', a: 'Keep a record of every attempt and message. A landlord who can show reasonable steps is not in breach only because they did not go to court for access.' },
      { q: 'Does it cover appliances?', a: 'No. It covers the fixed installation, including sockets, lights, the consumer unit and permanently connected items such as electric showers. Plug-in items are covered by PAT testing.' },
    ],
    sources: [S.electrical, S.safety, S.register],
  },
  pat: {
    facts: [
      ['Legal requirement', 'No, but supplied appliances must be safe'],
      ['How often', 'No fixed interval. Yearly is common in furnished lets'],
      ['What it covers', 'Plug-in items you supply'],
      ['Check your licence', 'An HMO licence may require it'],
    ],
    why: {
      intro: [
        'No law says a landlord must have a PAT test every year, and anyone who tells you otherwise is wrong. The law does say that the electrical items you supply must be safe.',
        'A PAT test is a simple, low-cost way to show you met that duty. If a kettle or washing machine ever causes harm, a dated record is far better than saying it looked fine.',
      ],
      points: [
        { t: 'It finds everyday faults', d: 'Damaged cables, the wrong fuse and loose plugs are common, and easy to fix on the spot.' },
        { t: 'It shows reasonable care', d: 'Insurers and councils may ask what you did to check the appliances you provided.' },
        { t: 'It matters most in furnished lets', d: 'More appliances and more changes of tenant mean more chances for something to be damaged.' },
      ],
    },
    process: [
      { t: 'Count the appliances', d: 'Only include items you provide. The base price covers up to 10.' },
      { t: 'Book the visit', d: 'We need 5 days’ notice. Many landlords book it alongside an EICR.' },
      { t: 'Look, then test', d: 'The engineer examines the plug, fuse, cable and casing, then uses a tester where it is needed.' },
      { t: 'Fix what can be fixed', d: 'Minor faults such as a plug or fuse are put right and tested again.' },
      { t: 'You receive the certificate', d: 'A digital list of each item with its result.' },
    ],
    prepare: [
      'List the appliances you own, including any in cupboards or the garage.',
      'Ask the tenant to have them available and switched off.',
      'Clear access to plugs behind white goods where possible.',
      'Remove anything old or damaged that you no longer want to provide.',
    ],
    result: {
      title: 'After the test',
      intro: 'Keep the certificate with your safety records and note the date for the next check.',
      points: [
        { t: 'Passed', d: 'The item was safe on the day. Tenants should still report damage straight away.' },
        { t: 'Failed', d: 'Take it out of use, then repair or replace it.' },
        { t: 'Between tests', d: 'Look at plugs and cables at every inspection and change of tenant.' },
      ],
    },
    faqs: [
      { q: 'How often should I have it done?', a: 'The Health and Safety Executive sets no fixed interval. It depends on the type of item and how it is used. For furnished lets, once a year or at each change of tenant is a sensible routine.' },
      { q: 'Do brand new appliances need testing?', a: 'Not usually. A new item should be supplied in a safe condition. A quick visual check when it is installed is enough, then include it next time.' },
    ],
    sources: [S.pat, S.safety, S.electrical],
  },
  'document-tenancy-checks': {
    facts: [
      ['Legal requirement', 'Certain written information is required before a tenancy is agreed'],
      ['Penalty for not giving it', 'Up to £7,000'],
      ['Type of tenancy', 'Almost all private lets in England are now rolling'],
      ['Applies to', 'Tenancies created on or after 1 May 2026'],
    ],
    why: {
      intro: [
        'Old tenancy templates are out of date. Since 1 May 2026, new private tenancies in England are rolling, with no fixed end date, and landlords must give tenants specific written information before the tenancy is agreed.',
        'Using a document you downloaded a few years ago can leave you with clauses that have no effect and required details that are missing.',
      ],
      points: [
        { t: 'Rent review clauses no longer work', d: 'New increases go through the official section 13 process: once a year, with at least two months’ notice.' },
        { t: 'Tenants can leave with notice', d: 'You cannot require more than two months. If the agreement says nothing, two months applies.' },
        { t: 'Pets need a proper answer', d: 'The document must explain that a tenant can ask to keep a pet and that you cannot refuse unreasonably.' },
        { t: 'Some grounds need early warning', d: 'To rely on certain possession grounds later, such as student lets, you must tell the tenant in writing at the start.' },
      ],
    },
    process: [
      { t: 'Send the details', d: 'Landlord and tenant names, the property, rent, deposit, bills, move-in date and any special arrangements.' },
      { t: 'We check the property documents', d: 'Including gas, electrical and energy certificates, and the details of who owns and lets the property.' },
      { t: 'We prepare the agreement', d: 'With the required written information included, so the tenant receives it all in one place.' },
      { t: 'You review it', d: 'Read it before it goes out, and tell us if anything does not match what was agreed.' },
      { t: 'It is signed before move-in', d: 'The information has to be given before the tenancy is agreed, not on the day of the keys.' },
    ],
    prepare: [
      'Have a postal address in England or Wales where the tenant can send notices.',
      'Decide which bills are included in the rent and which are paid separately.',
      'Finish referencing and right to rent checks first.',
      'Gather your gas record, EICR and EPC.',
    ],
    result: {
      title: 'The first 30 days',
      intro: 'Signing is not the end of the paperwork. These deadlines follow quickly.',
      points: [
        { t: 'Protect the deposit', d: 'Within 30 days of receiving it, and give the tenant the scheme’s required details in the same period.' },
        { t: 'Stay within the cap', d: 'Five weeks’ rent, or six where the yearly rent is £50,000 or more.' },
        { t: 'Register the property', d: 'The landlord register is opening region by region. Check when yours starts.' },
      ],
    },
    faqs: [
      { q: 'Can I still offer a 12-month fixed term?', a: 'Not for a normal private tenancy in England. Assured tenancies now roll from one rent period to the next.' },
      { q: 'Do I still need to give the How to Rent guide?', a: 'It has been withdrawn. New tenants must be given the required written information instead, usually inside the tenancy agreement.' },
      { q: 'What about tenants who moved in before 1 May 2026?', a: 'If there was a written agreement you do not need a new one, but you had to give the tenant the government’s Information Sheet by 31 May 2026. If you missed it, do it now.' },
    ],
    sources: [S.written, S.rra, S.deposit, S.rentIncrease, S.register],
  },
  'eviction-notice': {
    facts: [
      ['Section 21', 'Ended on 1 May 2026'],
      ['Notice now used', 'Section 8, on Form 3A'],
      ['Rent arrears notice', '4 weeks, once 3 months’ rent is owed'],
      ['Selling or moving in', '4 months, and not in the first 12 months'],
      ['Time to apply to court', 'Usually up to 12 months'],
    ],
    why: {
      intro: [
        'Landlords in England now have to give a legal reason to end a tenancy, and prove it. The reason, called a ground, decides how much notice you give and what evidence you need.',
        'Mistakes are expensive. The wrong form, date or ground can mean starting again, while the rent may still not be coming in.',
      ],
      points: [
        { t: 'The evidence comes first', d: 'A rent schedule, inspection reports, letters and photographs are what the court will look at. Collect them before you serve.' },
        { t: 'The deposit can stop you', d: 'For most grounds, the court will only grant possession if the deposit has been protected correctly or returned.' },
        { t: 'You cannot do it yourself', d: 'Changing locks or pressuring a tenant to leave is illegal. Only a court order, enforced properly, ends the matter.' },
      ],
    },
    process: [
      { t: 'Tell us what has happened', d: 'The tenancy start date, the problem, what is owed and what you have tried so far.' },
      { t: 'We look at the options', d: 'Which ground may apply, the notice period and what is missing. You get a clear price before any work begins.' },
      { t: 'The notice is prepared', d: 'On the correct form, with the ground, facts and dates set out.' },
      { t: 'The notice is served', d: 'With a record of how and when, which you will need as proof.' },
      { t: 'The notice period runs', d: 'Many cases settle here, with a payment plan or an agreed leaving date.' },
    ],
    prepare: [
      'The tenancy agreement and any later changes.',
      'A dated list of rent due and rent paid.',
      'Proof the deposit is protected and that the tenant got the required details.',
      'Gas, electrical and energy certificates.',
      'Copies of letters, emails and messages about the problem.',
    ],
    result: {
      title: 'If the tenant does not leave',
      intro: 'A notice does not end a tenancy on its own. These are the usual next steps.',
      points: [
        { t: 'Apply to the court', d: 'For notices given since 1 May 2026, you usually have up to 12 months to apply.' },
        { t: 'The hearing', d: 'For the main arrears ground, three months’ rent must be owed both when you serve the notice and at the hearing.' },
        { t: 'Enforcement', d: 'If the court orders possession and the tenant stays, only authorised enforcement officers can remove them.' },
      ],
    },
    faqs: [
      { q: 'Can I evict a tenant because I want to sell?', a: 'Yes, there is a ground for it. It needs four months’ notice, cannot be used in the first 12 months of the tenancy, and stops you re-letting the property for 12 months.' },
      { q: 'How quickly can I act on antisocial behaviour?', a: 'Landlords can begin court proceedings immediately on that ground. You will still need evidence, such as dated reports and witness statements.' },
      { q: 'Should I talk to the tenant first?', a: 'Nearly always. Early contact and a written payment plan are often quicker and cheaper than court, and show that you acted reasonably.' },
    ],
    sources: [S.notice, S.rra, S.deposit],
  },
  'legal-services': {
    facts: [
      ['Provided by', 'Our legal partners, not Landlord Help itself'],
      ['Covers', 'Possession, rent arrears and disputes'],
      ['Price', 'Quoted for your case before work starts'],
      ['Most useful', 'Before you act, not after'],
    ],
    why: {
      intro: [
        'The rules for landlords changed more in 2026 than they had in decades. Advice that was right a few years ago can now cost you a claim.',
        'A short conversation early often saves money. It is much cheaper to choose the right route at the start than to repair the wrong one in court.',
      ],
      points: [
        { t: 'Penalties have grown', d: 'Councils can impose up to £7,000 for a first or minor breach of the new rules and up to £40,000 for serious or repeated ones.' },
        { t: 'Possession needs proof', d: 'Without Section 21, most cases depend on evidence and a hearing.' },
        { t: 'Tenants can challenge you', d: 'They can take a rent increase to a tribunal, and claim up to three times the deposit if it was not protected.' },
      ],
    },
    process: [
      { t: 'Describe the problem', d: 'What happened, when, and what you want to achieve.' },
      { t: 'We pass it to the right partner', d: 'They tell you whether they can help and what they need to see.' },
      { t: 'You get a price', d: 'The scope and price are set out before you agree to anything.' },
      { t: 'The work begins', d: 'You deal directly with the people handling your case.' },
    ],
    prepare: [
      'Write a short timeline with dates.',
      'Gather the agreement, rent record, certificates and messages.',
      'Note any deadline, such as a hearing date or council letter.',
      'Do not send further threats or notices until you have had advice.',
    ],
    result: {
      title: 'Common routes',
      intro: 'The right option depends on the facts and on what matters most to you: the money, the property or a quick end.',
      points: [
        { t: 'Agree a solution', d: 'A payment plan or a planned move-out can avoid court altogether.' },
        { t: 'Recover the property', d: 'Through a notice, a possession claim and, if needed, enforcement.' },
        { t: 'Recover the debt', d: 'Arrears can be claimed with possession or separately after the tenant has left.' },
      ],
    },
    faqs: [
      { q: 'Is Landlord Help a law firm?', a: 'No. We put you in touch with legal partners who provide the service and agree their terms with you directly.' },
      { q: 'The council has written to me. What should I do?', a: 'Reply by the date in the letter and get advice first if a penalty is mentioned. There are fixed periods for sending your side and for appealing.' },
    ],
    sources: [S.rra, S.notice, S.deposit],
  },
  'rent-guarantee': {
    facts: [
      ['Legal requirement', 'No'],
      ['Covers', 'Up to 12 months of unpaid rent, plus legal costs'],
      ['Needed first', 'A passed reference for the tenant'],
      ['Policy length', '12 months'],
    ],
    why: {
      intro: [
        'Rent arrears take longer to resolve than most landlords expect. On the main arrears ground in England, the tenant has to owe at least three months’ rent before you can give notice, and the notice is four weeks.',
        'On a rent of £1,200, that is £3,600 owed before the notice is even served, with the court process still to come. The mortgage carries on throughout.',
      ],
      points: [
        { t: 'It replaces income, not just loss', d: 'Cover pays towards the rent while the problem is dealt with, subject to the policy terms.' },
        { t: 'Legal costs are included', d: 'Possession claims need preparation, and usually a hearing.' },
        { t: 'It steadies your decisions', d: 'With the income protected, you can follow the process properly and not rush into a mistake.' },
      ],
    },
    process: [
      { t: 'Reference the tenant', d: 'Cover is only available once the tenant, or their guarantor, has passed.' },
      { t: 'Ask for the policy wording', d: 'Read the limits, excess, waiting period and exclusions before you decide.' },
      { t: 'Start the cover', d: 'Best arranged to begin with the tenancy.' },
      { t: 'Report missed rent quickly', d: 'Policies set time limits for telling the insurer. Late notice is a common reason for problems.' },
    ],
    prepare: [
      'Keep the full reference report.',
      'Make sure the tenancy agreement is signed and up to date.',
      'Protect the deposit on time, and keep the proof.',
      'Record rent payments monthly, so a missed one is obvious.',
    ],
    result: {
      title: 'If you need to claim',
      intro: 'Act at the first missed payment, not the third.',
      points: [
        { t: 'Contact the tenant', d: 'It may be a simple mistake or a delay you can plan around.' },
        { t: 'Tell the insurer', d: 'Follow the policy’s time limits and use the legal helpline.' },
        { t: 'Do not agree changes alone', d: 'Accepting part payments or new terms without telling the insurer could affect the claim.' },
      ],
    },
    faqs: [
      { q: 'Can I insure a tenant who is already in arrears?', a: 'Normally not. Cover is for problems that arise after the policy starts, with a tenant who has passed referencing.' },
      { q: 'Is it the same as landlord insurance?', a: 'No. Landlord insurance protects the building and your liability. Rent guarantee insurance protects your income if the tenant does not pay.' },
    ],
    sources: [S.rra, S.notice],
  },
  'building-contents': {
    facts: [
      ['Legal requirement', 'No, but mortgage lenders usually insist on buildings cover'],
      ['Covers', 'The building, your contents, loss of rent and public liability'],
      ['Does not cover', 'The tenant’s own belongings'],
      ['Price', 'Quoted for your property'],
    ],
    why: {
      intro: [
        'Ordinary home insurance is written for people living in their own home. Once you let the property, that policy may not pay out, and you may only find out when you claim.',
        'Landlord insurance is designed for the risks of letting, including injury to a tenant or visitor and losing rent while a damaged home is repaired.',
      ],
      points: [
        { t: 'The building is your biggest risk', d: 'Fire, flood, storm and escape of water can cost far more than years of rent.' },
        { t: 'Liability can be larger still', d: 'If someone is hurt because of a fault in the property, a claim could be made against you.' },
        { t: 'Compliance supports your claim', d: 'Insurers may ask for gas and electrical records. Missing certificates can make a claim harder.' },
      ],
    },
    process: [
      { t: 'Send the property details', d: 'Address, type, age, construction, rebuild cost if you know it, and the type of tenant.' },
      { t: 'We arrange a quote', d: 'The premium depends on the property and the level of cover.' },
      { t: 'You check the wording', d: 'Look at the excess, limits and what happens if the property is empty.' },
      { t: 'Cover begins', d: 'Send the certificate to your lender if they ask for it.' },
    ],
    prepare: [
      'Find the rebuild cost. It is not the same as the market value.',
      'List furniture, carpets, curtains and appliances you own in the property.',
      'Be accurate about tenants, past claims and any time the property will be empty.',
      'If it is a leasehold flat, check what the freeholder already insures.',
    ],
    result: {
      title: 'Keeping your cover valid',
      intro: 'Policies come with conditions, so a few habits matter.',
      points: [
        { t: 'Report changes', d: 'Tell the insurer about new types of tenant, building work or long empty periods.' },
        { t: 'Keep your records', d: 'Inventories, inspections and safety certificates support a claim.' },
        { t: 'Remind tenants', d: 'Suggest they insure their own belongings, because your policy will not.' },
      ],
    },
    faqs: [
      { q: 'Do I need contents cover for an unfurnished property?', a: 'Possibly. Carpets, curtains, blinds and white goods may count as contents. Check what your buildings policy includes.' },
      { q: 'Does it cover damage by a tenant?', a: 'Some policies include it and others offer it as an extra. Ask about both accidental and malicious damage when you ask for a price.' },
    ],
    sources: [S.safety],
  },
}

export function depthFor(id: string): ServiceDepth | undefined {
  return SERVICE_DEPTH[id]
}

/** Intro and "which one do I need" help for each category page. */
export const CATEGORY_DEPTH: Record<string, { intro: string[]; choose: { need: string; ids: string[] }[] }> = {
  inventory: {
    intro: [
      'A deposit belongs to the tenant unless the landlord can prove a deduction is fair. These reports are that proof. They record how the property started, how it was looked after and how it was left.',
      'Adjudicators work only from the documents they are given. Independent, dated and photographed reports are far more persuasive than memory or a few phone pictures.',
    ],
    choose: [
      { need: 'A new tenant is moving in', ids: ['inventory-handover'] },
      { need: 'The tenancy is running and you want to check the property', ids: ['mid-tenancy-inspection', 'virtual-inspection'] },
      { need: 'The tenant is leaving', ids: ['check-out'] },
      { need: 'The tenant disagrees with a deduction', ids: ['check-comparison'] },
    ],
  },
  marketing: {
    intro: [
      'Every empty week costs rent you cannot get back. Good marketing shortens that gap and brings people who already know what the home is like.',
      'The rules have changed too. In England you must not accept more than the advertised rent, or turn people away because they have children or receive benefits, so the advert needs to be right from the start.',
    ],
    choose: [
      { need: 'You need tenants to find the property', ids: ['portal-advertising'] },
      { need: 'Your pictures are dark, old or taken on a phone', ids: ['photos-floorplans'] },
      { need: 'Applicants live far away', ids: ['video-tour'] },
      { need: 'You cannot be there to show people round', ids: ['accompanied-viewings'] },
    ],
  },
  referencing: {
    intro: [
      'Tenancies in England no longer have a fixed end date and Section 21 has ended, so choosing the right tenant matters more than ever.',
      'Referencing looks at whether someone can afford the rent and how they have managed before. It costs far less than a single missed payment.',
    ],
    choose: [
      { need: 'You have found an applicant', ids: ['referencing-service'] },
      { need: 'You want protection if the rent stops', ids: ['rent-guarantee'] },
    ],
  },
  compliance: {
    intro: [
      'These checks keep tenants safe and keep you within the law. Gas and electrical checks and an EPC are legal duties, with penalties of up to £40,000 for electrical safety breaches.',
      'They are also becoming harder to overlook. England’s landlord register is opening region by region and asks for evidence of gas safety, electrical safety and an EPC.',
    ],
    choose: [
      { need: 'The home has a boiler, gas hob or gas fire', ids: ['gas-safety'] },
      { need: 'You let any home in England', ids: ['eicr'] },
      { need: 'You are about to advertise', ids: ['epc'] },
      { need: 'You supply kettles, lamps or white goods', ids: ['pat'] },
    ],
  },
  legal: {
    intro: [
      'The rules for private tenancies in England changed on 1 May 2026. Tenancies now roll, Section 21 has ended, and new tenants must be given specific written information before they agree.',
      'Getting the paperwork right at the start is the cheapest legal protection you can buy. If things do go wrong, the right notice and good evidence decide how long it takes.',
    ],
    choose: [
      { need: 'You are starting a new tenancy', ids: ['document-tenancy-checks'] },
      { need: 'The tenant owes rent or has broken the terms', ids: ['eviction-notice'] },
      { need: 'There is a dispute, or a claim is likely', ids: ['legal-services'] },
    ],
  },
  insurance: {
    intro: [
      'Ordinary home insurance is not designed for a property you let. Landlords face two separate risks: something happening to the building, and the rent not being paid.',
      'They need different policies. Many landlords hold both.',
    ],
    choose: [
      { need: 'You want your rental income protected', ids: ['rent-guarantee'] },
      { need: 'You want the building and your contents protected', ids: ['building-contents'] },
    ],
  },
}
