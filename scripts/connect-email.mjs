// Turns on order emails. Run it yourself: the key is typed in hidden and never printed.
//   node scripts/connect-email.mjs
// It sends one test email first, and only saves the key to Vercel if Resend accepts it.
import { spawnSync } from 'node:child_process'
import { createInterface } from 'node:readline/promises'

const TO = 'info@houseoflettings.co.uk'
const FROM = 'Landlord Help <orders@houseoflettings.uk>'

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
const asked = rl.question('Paste the Resend API key and press Enter (nothing will show): ')
rl._writeToOutput = () => {}
const key = (await asked).trim()
rl.close()
console.log()
if (!/^re_[A-Za-z0-9_]{10,}$/.test(key)) {
  console.error('That does not look like a Resend key. It should start with re_')
  process.exit(1)
}
const res = await fetch('https://api.resend.com/emails', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ from: FROM, to: [TO], subject: 'Landlord Help: order emails are on', text: 'This is a test. New orders from the Landlord Help website will arrive here.' }),
})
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
