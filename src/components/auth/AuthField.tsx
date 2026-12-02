import type { ChangeEvent } from 'react'

export interface AuthFieldProps {
  id: string
  name: string
  type: 'text' | 'email' | 'password'
  label: string
  placeholder: string
  autoComplete: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

/**
 * Styled text/email/password input with screen-reader label for auth forms.
 */
export function AuthField({
  id,
  name,
  type,
  label,
  placeholder,
  autoComplete,
  value,
  onChange,
}: AuthFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="h-[46px] w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
      />
    </div>
  )
}
