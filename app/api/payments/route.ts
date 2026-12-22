import { NextResponse } from 'next/server'
import { cardOffered } from '@/lib/server/stripe'

export const dynamic = 'force-dynamic'

/** Tells the order form whether to offer card payment. */
export async function GET() {
  return NextResponse.json(await cardOffered(), { headers: { 'Cache-Control': 'no-store' } })
}
