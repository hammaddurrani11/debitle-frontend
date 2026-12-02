import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthField } from '../../components/auth/AuthField'
import type { ForgotPasswordPayload } from '../../types/auth'
import { isValidEmail } from '../../utils/validation'

/**
 * Password reset request page matching the centered card design.
 */
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submittedPayload, setSubmittedPayload] =
    useState<ForgotPasswordPayload | null>(null)

  const handleEmailChange = (nextEmail: string) => {
    setEmail(nextEmail)
    if (error) setError(null)
    if (submittedPayload) setSubmittedPayload(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      setSubmittedPayload(null)
      return
    }

    setError(null)
    setSubmittedPayload({ email: email.trim() })
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-8 sm:py-12">
      <AuthCard>
        <h1 className="text-[21px] font-medium leading-tight tracking-tight text-heading sm:text-[24px]">
          Forgot your password?
        </h1>

        <p className="mt-2.5 text-sm text-slate-500">
          You&apos;ll get an email with a reset link
        </p>

        <Link
          to="/login"
          className="mt-5 inline-block text-[13px] font-medium text-accent transition-colors hover:text-accent-hover hover:underline"
        >
          Back To Login?
        </Link>

        <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-3.5">
          <AuthField
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="your-email@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
          />

          {error && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          {submittedPayload && (
            <p role="status" className="text-xs font-medium text-emerald-700">
              Password reset link requested for {submittedPayload.email}.
            </p>
          )}

          <AuthButton>Request Reset</AuthButton>
        </form>
      </AuthCard>
    </main>
  )
}
