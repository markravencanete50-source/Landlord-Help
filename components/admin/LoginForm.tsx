'use client'

import { useActionState } from 'react'
import { loginAction } from '@/app/admin/actions'
import { SubmitButton } from './SubmitButton'

export function LoginForm() {
  const [error, action] = useActionState(loginAction, '')
  return (
    <form action={action} className="adm-form">
      <label>
        Email
        <input name="email" type="email" className="input" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" className="input" autoComplete="current-password" required />
      </label>
      {error && (
        <p className="err" role="alert">
          {error}
        </p>
      )}
      <SubmitButton>Sign in</SubmitButton>
    </form>
  )
}
