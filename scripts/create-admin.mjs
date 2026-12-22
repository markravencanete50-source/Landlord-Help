// Creates (or re-activates) an admin. The password is typed by the person running it and is never stored by this script.
//   node --env-file=.env.local scripts/create-admin.mjs name@example.com "Full Name"
import { createInterface } from 'node:readline/promises'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const [emailArg, name] = process.argv.slice(2)
const { FIREBASE_PROJECT_ID: projectId, FIREBASE_CLIENT_EMAIL: clientEmail, FIREBASE_PRIVATE_KEY: key, FIREBASE_API_KEY: apiKey } = process.env
if (!emailArg || !name || !projectId || !apiKey) {
  console.error('Usage: node --env-file=.env.local scripts/create-admin.mjs email "Full Name"')
  process.exit(1)
}
const email = emailArg.trim().toLowerCase()
let password = process.env.ADMIN_PASSWORD
if (!password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const asked = rl.question('Password for this admin (at least 12 characters, hidden as you type): ')
  // Keep the typed characters off the screen.
  rl._writeToOutput = () => {}
  password = await asked
  console.log()
  rl.close()
}
if (password.length < 12) {
  console.error('Use at least 12 characters.')
  process.exit(1)
}
const host = process.env.FIREBASE_AUTH_EMULATOR_HOST
const base = host ? `http://${host}/identitytoolkit.googleapis.com` : 'https://identitytoolkit.googleapis.com'
const call = async (method) => {
  const r = await fetch(`${base}/v1/accounts:${method}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  })
  return { ok: r.ok, error: (await r.json()).error?.message }
}
const created = await call('signUp')
// Anyone can register an address with Firebase Auth, so an existing sign in only becomes an admin if this password opens it.
if (!created.ok && !(created.error === 'EMAIL_EXISTS' && (await call('signInWithPassword')).ok)) {
  console.error(
    created.error === 'EMAIL_EXISTS'
      ? 'That email already has a sign in with a different password. Delete it in Firebase > Authentication, then run this again.'
      : `Could not create the sign in: ${created.error}`,
  )
  process.exit(1)
}
initializeApp(process.env.FIRESTORE_EMULATOR_HOST ? { projectId } : { projectId, credential: cert({ projectId, clientEmail, privateKey: key.replace(/\\n/g, '\n') }) })
await getFirestore().collection('admins').doc(email).set({ name, active: true, createdAt: new Date().toISOString() }, { merge: true })
console.log(`${email} can now sign in at /admin.`)
