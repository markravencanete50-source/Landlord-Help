// Short guides. UK law, written for England unless stated.
// LEGAL COPY: review before launch. Rules change, so each guide carries a "check the current rules" note.

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'h2'; text: string }

export type Guide = {
  slug: string
  title: string
  metaTitle: string
  summary: string
  description: string
  serviceId: string
  faqs: { q: string; a: string }[]
  body: GuideBlock[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'landlord-gas-safety-rules',
    title: 'Landlord gas safety rules',
    metaTitle: 'Landlord Gas Safety Rules Explained | Annual CP12 Check | Landlord Help',
    summary: 'Annual checks, who can do them, who must receive the certificate and how long to keep it.',
    description:
      'What landlords in Great Britain must do about gas safety: the annual check by a Gas Safe registered engineer, giving tenants the certificate and keeping records.',
    serviceId: 'gas-safety',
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
        text: 'You must also keep the gas pipework, appliances and flues you supply in safe working order throughout the tenancy. If a tenant reports a fault, act quickly and keep a record of what you did. A boiler service is not a legal requirement but is recommended.',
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
    title: 'EICR: the 5-year electrical safety check',
    metaTitle: 'EICR for Landlords | Required Every 5 Years in England | Landlord Help',
    summary: 'What an EICR is, how often it is needed in England, and what to do with the report.',
    description:
      'Landlords in England must have the electrical installation inspected and tested at least every 5 years. What an EICR covers, who gets a copy, and what happens if faults are found.',
    serviceId: 'eicr',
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
        text: 'The report will rate the installation satisfactory or unsatisfactory and list observations with codes. If it is unsatisfactory because of urgent or potentially dangerous faults, the landlord must have the remedial work done within 28 days, or sooner if the report specifies a shorter period, and confirm completion in writing.',
      },
      { type: 'h2', text: 'Penalties' },
      {
        type: 'p',
        text: 'Local authorities can issue financial penalties of up to £30,000 for breaches in England. Check the current rules on GOV.UK before relying on this guide.',
      },
    ],
  },
  {
    slug: 'epc-minimum-rating-e',
    title: 'EPCs and the minimum rating of E',
    metaTitle: 'EPC for Landlords | Minimum Rating E in England and Wales | Landlord Help',
    summary: 'When you need an EPC, what the minimum rating is and where exemptions fit.',
    description:
      'Landlords in England and Wales need a valid EPC before marketing a property, and new lets generally need a rating of E or above. How long an EPC lasts and what exemptions exist.',
    serviceId: 'epc',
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
        text: 'You need a valid EPC before you market a property to let, and a copy must be made available to prospective tenants. A tenant should also be given a copy of the EPC at the start of the tenancy.',
      },
      { type: 'h2', text: 'The minimum rating' },
      {
        type: 'p',
        text: 'Under the Minimum Energy Efficiency Standards, a privately rented property in England or Wales generally has to have an EPC rating of at least E. If the property is below E, you need to carry out improvements, or register a valid exemption, before you let it. Local authorities can issue penalties for letting a property that falls below the standard without an exemption.',
      },
      { type: 'h2', text: 'How long an EPC lasts' },
      {
        type: 'p',
        text: 'An EPC is valid for 10 years. You can reuse a valid certificate for new tenancies in that time, although a new one may be worth having if you have carried out improvements and want the rating to reflect them.',
      },
      { type: 'h2', text: 'Looking ahead' },
      {
        type: 'p',
        text: 'The government has set out proposals to raise the minimum standard for rented homes in future. Because the position can change, check current guidance on GOV.UK when you plan upgrades.',
      },
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}
