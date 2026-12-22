import { CATEGORY_CARD, CATEGORY_IMAGE } from './category-images'
import type { CategoryId } from './services'

/** Real photographs that show the actual job. Anything not listed uses its category photograph. */
const SERVICE_IMAGE: Record<string, { src: string; alt: string }> = {
  'gas-safety': { src: '/images/job-gas-burner.webp', alt: 'Blue flames on a gas hob burner' },
  epc: { src: '/images/job-radiator-valve.webp', alt: 'A hand turning the heating valve on a radiator' },
  pat: { src: '/images/job-washing-machine.webp', alt: 'Loading a washing machine in a rented home' },
  'check-out': { src: '/images/job-keys-stairs.webp', alt: 'House keys held up in a hallway' },
  'inventory-handover': { src: '/images/job-keys-handover.webp', alt: 'House keys being handed to a new tenant' },
  'accompanied-viewings': { src: '/images/job-viewing.webp', alt: 'An agent showing a family around a kitchen' },
  'rent-guarantee': { src: '/images/job-calculator.webp', alt: 'Working out figures on a calculator' },
}

export function serviceImage(id: string, category: CategoryId): { src: string; alt: string; card: string; og: string } {
  const own = SERVICE_IMAGE[id]
  return own ? { ...own, card: `/images/cards/${id}.webp`, og: `/og/${id}.jpg` } : { src: CATEGORY_IMAGE[category], alt: '', card: CATEGORY_CARD[category], og: `/og/${category}.jpg` }
}
