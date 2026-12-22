// Turns on card payments. Run it yourself: the key is typed in hidden and never printed.
//   node scripts/connect-stripe.mjs
// A test key (sk_test_) shows card payment only to you, from Admin > Payments. A live key (sk_live_) shows it to customers.
import { spawnSync } from 'node:child_process'
import { askHidden } from './ask-hidden.mjs'

const SITE = 'https://landlord-help-theta.vercel.app'
const HOOK = `${SITE}/api/stripe`
const EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.expired', 'charge.refunded']
const stop = (why) => {
  console.error(why)
  process.exit(1)
}

const key = await askHidden('Paste the Stripe secret key and press Enter (nothing will show): ')
if (!/^(sk|rk)_(test|live)_[A-Za-z0-9]{10,}$/.test(key)) stop('That does not look like a Stripe secret key. It should start with sk_test_ or sk_live_')
const live = key.includes('_live_')
const run = Date.now()

async function stripe(method, path, params, once) {
  for (let tries = 1; ; tries++) {
    try {
      const res = await fetch(`https://api.stripe.com/v1${path}`, {
        method,
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded', ...(once ? { 'Idempotency-Key': once } : {}) },
        body: params?.toString(),
        signal: AbortSignal.timeout(15000),
      })
      const json = await res.json()
      if (!res.ok) stop(`Stripe refused it (${res.status}): ${json.error?.message ?? 'no reason given'}`)
      return json
    } catch {
      if (tries === 5) stop('Could not reach Stripe. Check the connection and run this again.')
      await new Promise((r) => setTimeout(r, 1500))
    }
  }
}
function save(name, value) {
  const done = spawnSync(`vercel env add ${name} production --force`, { input: value, shell: true, encoding: 'utf8' })
  if (done.status !== 0) stop(`Vercel did not accept ${name}. Run "vercel login" and try again.`)
}

const before = (await stripe('GET', '/webhook_endpoints?limit=100')).data.filter((h) => h.url === HOOK)
const params = new URLSearchParams({ url: HOOK, description: 'Landlord Help card payments' })
EVENTS.forEach((e) => params.append('enabled_events[]', e))
const hook = await stripe('POST', '/webhook_endpoints', params, `landlord-help-hook-${run}`)
save('STRIPE_WEBHOOK_SECRET', hook.secret)
save('STRIPE_SECRET_KEY', key)
// Only connections this script made earlier, for this exact address, are replaced.
for (const old of before) await stripe('DELETE', `/webhook_endpoints/${old.id}`)
console.log(`Saved to Vercel in ${live ? 'LIVE' : 'TEST'} mode. The site needs one redeploy to start using it.`)
console.log(live ? 'After that, customers can pay by card.' : 'After that, open Admin > Payments and choose "Try a test payment". Customers will not see it.')
