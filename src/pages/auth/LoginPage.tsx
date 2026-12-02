import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthButton } from '../../components/auth/AuthButton'
import { AuthField } from '../../components/auth/AuthField'
import type { LoginPayload } from '../../types/auth'
import { isValidEmail } from '../../utils/validation'

interface LoginValues {
  email: string
  password: string
}

interface LoginFieldConfig {
  name: keyof LoginValues
  type: 'email' | 'password'
  label: string
  placeholder: string
  autoComplete: string
}

const INITIAL_VALUES: LoginValues = {
  email: '',
  password: '',
}

const LOGIN_FIELDS: readonly LoginFieldConfig[] = [
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'Email',
    autoComplete: 'email',
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: 'Password',
    autoComplete: 'current-password',
  },
]

function validateLogin(values: LoginValues): string | null {
  if (!isValidEmail(values.email)) {
    return 'Please enter a valid email address.'
  }
  if (!values.password) {
    return 'Please enter your password.'
  }
  return null
}

/**
 * Shared sign-in page for all system roles matching the clean white centered layout.
 */
export function LoginPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<LoginValues>(INITIAL_VALUES)
  const [error, setError] = useState<string | null>(null)

  const handleFieldChange = (field: keyof LoginValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (error) setError(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationError = validateLogin(values)
    if (validationError) {
      setError(validationError)
      return
    }

    const payload: LoginPayload = {
      email: values.email.trim(),
      password: values.password,
    }

    setError(null)
    navigate('/client/dashboard', { state: { email: payload.email } })
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-8 sm:py-12">
      <div className="flex w-full max-w-[356px] flex-col items-center">
        <h1 className="text-center text-2xl font-medium leading-tight tracking-[0.06em] text-heading sm:text-[30px]">
          Sign in
        </h1>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 w-full space-y-4 sm:mt-8"
        >
          {LOGIN_FIELDS.map((field) => (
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

          <AuthButton>Login</AuthButton>
        </form>

        <div className="mt-3.5 flex flex-col items-center text-center">
          <Link
            to="/forgot-password"
            className="text-[13px] text-accent transition-colors hover:text-accent-hover hover:underline"
          >
            Forgot Your Password?
          </Link>

          <p className="mt-2 text-[13px] text-slate-500">New Here?</p>

          <Link
            to="/register"
            className="mt-1.5 text-[13px] font-semibold text-slate-950 transition-colors hover:text-accent hover:underline"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  )
}
