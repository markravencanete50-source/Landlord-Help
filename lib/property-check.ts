// The home page "property check": what a rental needs, worked out from a few facts about it (England).
export type FactId = 'gas' | 'tenant' | 'advertise' | 'furnished'

export const FACTS: { id: FactId; label: string; when: string }[] = [
  { id: 'gas', label: 'It has gas', when: 'If there is gas' },
  { id: 'tenant', label: 'A new tenant is moving in', when: 'For a new tenant' },
  { id: 'advertise', label: 'I am about to advertise it', when: 'Before you advertise' },
  { id: 'furnished', label: 'It is furnished', when: 'If furnished' },
]

/** when: null = every rental. law: a legal duty in England, not just good practice. */
export const NEEDS: { service: string; label: string; when: FactId | null; law: boolean }[] = [
  { service: 'eicr', label: 'EICR', when: null, law: true },
  { service: 'gas-safety', label: 'Gas safety', when: 'gas', law: true },
  { service: 'epc', label: 'EPC', when: 'advertise', law: true },
  { service: 'inventory-handover', label: 'Inventory', when: 'tenant', law: false },
  { service: 'referencing-service', label: 'Referencing', when: 'tenant', law: false },
  { service: 'document-tenancy-checks', label: 'Agreement', when: 'tenant', law: false },
  { service: 'photos-floorplans', label: 'Photos and floor plan', when: 'advertise', law: false },
  { service: 'pat', label: 'PAT testing', when: 'furnished', law: false },
]

export const REGIONS: { name: string; opens: string; closes: string }[] = [
  { name: 'West Midlands', opens: '2026-12-15', closes: '2027-03-14' },
  { name: 'East of England', opens: '2027-01-15', closes: '2027-04-14' },
  { name: 'East Midlands', opens: '2027-02-15', closes: '2027-05-14' },
  { name: 'South East', opens: '2027-03-15', closes: '2027-06-14' },
  { name: 'Yorkshire and the Humber', opens: '2027-04-15', closes: '2027-07-14' },
  { name: 'North West', opens: '2027-05-15', closes: '2027-08-14' },
  { name: 'North East', opens: '2027-06-15', closes: '2027-09-14' },
  { name: 'London', opens: '2027-07-15', closes: '2027-10-14' },
  { name: 'South West', opens: '2027-08-15', closes: '2027-11-14' },
]
