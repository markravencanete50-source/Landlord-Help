// Sends lead emails with Resend (REST API). No SDK dependency.
// Nothing is sent, and the API returns 503, unless RESEND_API_KEY and LEADS_TO_EMAIL are set.

import { SEND_FAILED_MESSAGE } from './config'

export const NOT_CONFIGURED_MESSAGE = SEND_FAILED_MESSAGE

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL)
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function sendLead(opts: {
  subject: string
  replyTo: string
  rows: [string, string][]
}): Promise<{ ok: boolean }> {
  const key = process.env.RESEND_API_KEY
  const to = process.env.LEADS_TO_EMAIL
  if (!key || !to) return { ok: false }
  const from = process.env.RESEND_FROM_EMAIL || 'Landlord Help <onboarding@resend.dev>'
  const text = opts.rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')
  const html =
    '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">' +
    opts.rows
      .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v || '-').replace(/\n/g, '<br>')}</td></tr>`)
      .join('') +
    '</table>'
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      // The request is already saved, so never keep the customer waiting on a slow email service.
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: opts.replyTo,
        subject: opts.subject.replace(/\s+/g, ' '),
        text,
        html,
      }),
    })
    return { ok: res.ok }
  } catch {
    return { ok: false }
  }
}
