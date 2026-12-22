// Connects this site to its Firebase project in one go. Run it yourself: secrets are never printed.
//   node scripts/connect-firebase.mjs [path-to-key.json] [--check] [--no-admin]
// 1. Finds the private key you downloaded (Firebase > Project settings > Service accounts > Generate new private key)
// 2. Writes .env.local (ignored by git) and the same settings to Vercel production
// 3. Asks for the first admin's name, email and password
import { execSync, spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'

const PROJECT = 'landlord-help-uk'
const check = process.argv.includes('--check')
const stop = (m) => {
  console.error(`\nStopped: ${m}`)
  process.exit(1)
}

const downloads = join(homedir(), 'Downloads')
const file =
  process.argv.slice(2).find((a) => !a.startsWith('--')) ??
  (existsSync(downloads) ? readdirSync(downloads) : [])
    .filter((f) => f.startsWith(PROJECT) && f.endsWith('.json'))
    .map((f) => join(downloads, f))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0]
if (!file || !existsSync(file)) stop(`no key file found in Downloads. It should start with "${PROJECT}" and end with ".json".`)
const key = JSON.parse(readFileSync(file, 'utf8'))
if (key.project_id !== PROJECT || !key.private_key || !key.client_email) stop('that file is not a key for the Landlord Help project.')

const sdk = execSync(`firebase apps:sdkconfig WEB --project ${PROJECT}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
const apiKey = sdk.match(/"?apiKey"?:\s*"([^"]+)"/)?.[1]
if (!apiKey) stop('could not read the web app settings. Run "firebase login" first.')

const old = existsSync('.env.local') ? readFileSync('.env.local', 'utf8') : ''
const secret = old.match(/^ADMIN_SESSION_SECRET="?([^"\r\n]{32,})"?/m)?.[1] ?? randomBytes(32).toString('hex')
const settings = {
  FIREBASE_PROJECT_ID: PROJECT,
  FIREBASE_CLIENT_EMAIL: key.client_email,
  FIREBASE_PRIVATE_KEY: key.private_key.replace(/\n/g, '\\n'),
  FIREBASE_API_KEY: apiKey,
  ADMIN_SESSION_SECRET: secret,
}
console.log(`Using ${file}`)
if (check) {
  console.log(`Ready to set: ${Object.keys(settings).join(', ')}`)
  process.exit(0)
}

const kept = old.split(/\r?\n/).filter((l) => l && !Object.keys(settings).some((k) => l.startsWith(`${k}=`)))
writeFileSync('.env.local', [...kept, ...Object.entries(settings).map(([k, v]) => `${k}="${v}"`), ''].join('\n'))
console.log('Saved .env.local')

for (const [name, value] of Object.entries(settings)) {
  const r = spawnSync(`vercel env add ${name} production --force`, { input: value, shell: true, encoding: 'utf8' })
  if (r.status !== 0) stop(`Vercel did not accept ${name}. Run "vercel login" and try again.`)
  console.log(`Added ${name} to Vercel`)
}

if (process.argv.includes('--no-admin')) {
  console.log('\nConnected. Add the first admin with scripts/create-admin.mjs.')
  process.exit(0)
}

const rl = createInterface({ input: process.stdin, output: process.stdout })
const name = (await rl.question('\nYour name: ')).trim()
const email = (await rl.question('Your admin email: ')).trim()
rl.close()
if (!name || !/^[^\s@"]+@[^\s@"]+$/.test(email)) stop('a name and a valid email are needed. Run this again.')
const admin = spawnSync(process.execPath, ['--env-file=.env.local', 'scripts/create-admin.mjs', email, name], { stdio: 'inherit' })
if (admin.status !== 0) stop('the admin was not created. Check Email/Password is switched on in Firebase > Authentication, then run this again.')
console.log(`\nAll done. You can now delete ${file}`)
