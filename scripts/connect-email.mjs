// Turns on order emails. Run it yourself: the key is typed in hidden and never printed.
//   node scripts/connect-email.mjs
// It sends one test email first, and only saves the key to Vercel if Resend accepts it.
import { spawnSync } from 'node:child_process'
import { askHidden } from './ask-hidden.mjs'

const TO = 'info@houseoflettings.co.uk'
const FROM = 'Landlord Help <orders@houseoflettings.uk>'

const key = await askHidden('Paste the Resend API key and press Enter (nothing will show): ')
if (!/^re_[A-Za-z0-9_]{10,}$/.test(key)) {
  console.error('That does not look like a Resend key. It should start with re_')
  process.exit(1)
}
let res
for (let tries = 1; !res; tries++) {
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        // Resend ignores a repeat with the same value, so a retry can never send two emails.
        'Idempotency-Key': `landlord-help-setup-${new Date().toISOString().slice(0, 13)}`,
      },
      body: JSON.stringify({ from: FROM, to: [TO], subject: 'Landlord Help: order emails are on', text: 'This is a test. New orders from the Landlord Help website will arrive here.' }),
    })
  } catch {
    if (tries === 5) {
      console.error('Could not reach Resend. Nothing was saved. Check the connection and run this again.')
      process.exit(1)
    }
    await new Promise((r) => setTimeout(r, 1500))
  }
}
if (!res.ok) {
  const why = await res.json().catch(() => ({}))
  console.error(`Resend refused it (${res.status}): ${why.message ?? 'no reason given'}. Nothing was saved.`)
  process.exit(1)
}
console.log(`Test email sent to ${TO}.`)
const saved = spawnSync('vercel env add RESEND_API_KEY production --force', { input: key, shell: true, encoding: 'utf8' })
if (saved.status !== 0) {
  console.error('Vercel did not accept the key. Run "vercel login" and try again.')
  process.exit(1)
}
console.log('Saved to Vercel. The site needs one redeploy to start using it.')
