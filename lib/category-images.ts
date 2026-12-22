import type { CategoryId } from './services'

export const CATEGORY_IMAGE: Record<CategoryId, string> = {
  inventory: '/images/cat-inventory-window-check.webp',
  marketing: '/images/cat-marketing-living-room.webp',
  referencing: '/images/cat-referencing-handshake.webp',
  compliance: '/images/cat-compliance-electrician.webp',
  legal: '/images/job-signing.webp',
  insurance: '/images/insurance-rain-roof.webp',
}

/** The same photographs cut to one 3:2 shape around their subject, for grids. */
export const CATEGORY_CARD: Record<CategoryId, string> = {
  inventory: '/images/cards/inventory.webp',
  marketing: '/images/cards/marketing.webp',
  referencing: '/images/cards/referencing.webp',
  compliance: '/images/cards/compliance.webp',
  legal: '/images/cards/legal.webp',
  insurance: '/images/cards/insurance.webp',
}
