import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  icon: LucideIcon
  children: ReactNode
  className?: string
}

/**
 * White dashboard card with sky-tinted icon badge and DM Sans medium heading.
 */
export function DashboardCard({
  title,
  icon: Icon,
  children,
  className = '',
}: DashboardCardProps) {
  return (
    <section
      className={`rounded-2xl border border-slate-100/80 bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-5 ${className}`.trim()}
    >
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sky-50 text-[#0FA8E2]"
          aria-hidden="true"
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
        </span>
        <h2 className="min-w-0 text-[13px] leading-snug font-medium text-heading sm:text-[13.5px]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}
