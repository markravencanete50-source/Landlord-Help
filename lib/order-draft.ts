// Keeps the form while the customer is on Stripe's page, in this browser tab only, so nothing is lost if they come back.
const KEY = 'lh-order-draft'

export function saveDraft(draft: object): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft))
  } catch {
    // Storage is blocked: they can still pay.
  }
}
export function readDraft<T>(): Partial<T> | null {
  try {
    const d: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    return d && typeof d === 'object' ? (d as Partial<T>) : null
  } catch {
    return null
  }
}
export function clearDraft(): void {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // Nothing was stored.
  }
}
