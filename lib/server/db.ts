import 'server-only'
// Only firebase-admin/app and /firestore are used. firebase-admin/auth is avoided on purpose: it breaks on Vercel.
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import type { Firestore } from 'firebase-admin/firestore'

const projectId = process.env.FIREBASE_PROJECT_ID
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')
const emulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST)

export function dbConfigured(): boolean {
  return Boolean(projectId && (emulator || (clientEmail && privateKey)))
}

export function db(): Firestore {
  if (!dbConfigured()) throw new Error('The database is not set up. Add the FIREBASE_ variables.')
  const app =
    getApps()[0] ??
    initializeApp(emulator ? { projectId } : { projectId, credential: cert({ projectId, clientEmail, privateKey }) })
  return getFirestore(app)
}
