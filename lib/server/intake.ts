import 'server-only'
import { emailConfigured, sendLead } from '../email'
import { saveOrder } from './crm'
import type { NewOrder } from './crm'
import { dbConfigured } from './db'

/**
 * Takes in a website form: saves it for the admin, then emails the team. Either one is enough for the visitor to be
 * told it was sent, so an email problem never loses an order (and the other way round).
 */
export async function takeIn(order: NewOrder, mail: Parameters<typeof sendLead>[0]): Promise<{ ok: boolean; number: string }> {
  let number = ''
  if (dbConfigured()) {
    try {
      number = (await saveOrder(order)).number
    } catch (e) {
      console.error('Saving a website request failed', e instanceof Error ? e.message : e)
    }
  }
  let sent = false
  if (emailConfigured()) {
    sent = (await sendLead({ ...mail, subject: number ? `${number} ${mail.subject}`.slice(0, 200) : mail.subject })).ok
    if (!sent) console.error('Emailing a website request failed', number)
  }
  return { ok: Boolean(number) || sent, number }
}
