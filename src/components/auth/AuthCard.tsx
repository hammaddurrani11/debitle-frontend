import type { ReactNode } from 'react'

interface AuthCardProps {
  children: ReactNode
  className?: string
}

/**
 * Elevated white card container shared across boxed auth screens.
 */
export function AuthCard({ children, className = '' }: AuthCardProps) {
  return (
    <div
      className={`w-full max-w-[396px] rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_6px_28px_rgba(15,23,42,0.045)] sm:p-6 ${className}`.trim()}
    >
      {children}
    </div>
  )
}
