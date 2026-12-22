import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/admin/LoginForm'
import { adminConfigured, currentAdmin } from '@/lib/server/session'

export const dynamic = 'force-dynamic'

export default async function LoginPage() {
  if (await currentAdmin()) redirect('/admin')
  return (
    <div className="adm-login">
      <h1>Landlord Help admin</h1>
      {adminConfigured() ? <LoginForm /> : <p>The admin is not set up on this site yet. The Firebase settings are missing.</p>}
    </div>
  )
}
