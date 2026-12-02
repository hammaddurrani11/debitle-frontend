import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthField } from '../../components/auth/AuthField'
import type { ClientRegisterPayload } from '../../types/auth'
import { USER_ROLES } from '../../types/roles'
import { isValidEmail } from '../../utils/validation'

interface FormValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

interface RegisterField {
  name: keyof FormValues
  type: 'text' | 'email' | 'password'
  label: string
  placeholder: string
  autoComplete: string
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const REGISTER_FIELDS: readonly RegisterField[] = [
  {
    name: 'fullName',
    type: 'text',
    label: 'Full Name',
    placeholder: 'Full Name',
    autoComplete: 'name',
  },
  {
    name: 'email',
    type: 'email',
    label: 'Email Address',
    placeholder: 'Email Address',
    autoComplete: 'email',
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: 'Password',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmPassword',
    type: 'password',
    label: 'Confirm Password',
    placeholder: 'Confirm Password',
    autoComplete: 'new-password',
  },
]

function validateRegistration(values: FormValues): string | null {
  if (!values.fullName.trim()) {
    return 'Please enter your full name.'
  }
  if (!isValidEmail(values.email)) {
    return 'Please enter a valid email address.'
  }
  if (values.password.length < 8) {
    return 'Password must be at least 8 characters.'
  }
  if (values.password !== values.confirmPassword) {
    return 'Passwords do not match.'
  }
  return null
}

/**
 * Client self-registration page matching the centered card layout.
 */
export function ClientRegisterPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [error, setError] = useState<string | null>(null)
  const [submittedPayload, setSubmittedPayload] =
    useState<ClientRegisterPayload | null>(null)

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (error) setError(null)
    if (submittedPayload) setSubmittedPayload(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationError = validateRegistration(values)
    if (validationError) {
      setError(validationError)
      setSubmittedPayload(null)
      return
    }

    const payload: ClientRegisterPayload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
      confirmPassword: values.confirmPassword,
      role: USER_ROLES.CLIENT,
    }

    setError(null)
    setSubmittedPayload(payload)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-8 sm:py-12">
      <div className="flex w-full max-w-[396px] flex-col items-center">
        <h1 className="text-center text-2xl font-medium leading-tight tracking-tight text-heading sm:text-[30px]">
          Register your account
        </h1>

        <p className="mt-2.5 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-accent transition-colors hover:text-accent-hover hover:underline"
          >
            Login
          </Link>
        </p>

        <AuthCard className="mt-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {REGISTER_FIELDS.map((field) => (
              <AuthField
                key={field.name}
                id={field.name}
                name={field.name}
                type={field.type}
                label={field.label}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                value={values[field.name]}
                onChange={(e) => handleFieldChange(field.name, e.target.value)}
              />
            ))}

            {error && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            {submittedPayload && (
              <p
                role="status"
                className="text-xs font-medium text-emerald-700"
              >
                Account details validated for {submittedPayload.email}.
              </p>
            )}

            <AuthButton>Register Now!</AuthButton>
          </form>
        </AuthCard>
      </div>
    </main>
  )
}
