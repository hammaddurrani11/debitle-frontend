import type { ReactNode } from 'react'

interface AuthButtonProps {
  children: ReactNode
}

/**
 * Primary pill submit button using the global #003860 accent color.
 */
export function AuthButton({ children }: AuthButtonProps) {
  return (
    <button
      type="submit"
      className="h-[46px] w-full cursor-pointer rounded-full bg-accent text-sm font-medium text-white transition hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
    </button>
  )
}
