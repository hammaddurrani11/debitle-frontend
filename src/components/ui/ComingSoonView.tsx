import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

interface ComingSoonViewProps {
  title: string
  subtitle: string
  featureLabel?: string
  icon: LucideIcon
}

/**
 * Reusable section Coming Soon screen matching the Bank Statements reference layout.
 */
export function ComingSoonView({
  title,
  subtitle,
  featureLabel = title,
  icon: Icon,
}: ComingSoonViewProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
          <Icon className="h-7 w-7" strokeWidth={1.9} />
        </span>
        <div className="leading-tight">
          <h1 className="text-lg font-medium text-heading">{title}</h1>
          <p className="mt-0.5 text-[11.5px] text-slate-500">{subtitle}</p>
        </div>
      </div>

      <section className="flex min-h-[380px] w-full flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-5 py-12 text-center shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:min-h-[460px] lg:min-h-[510px]">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white shadow-xs"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current">
            <path d="M21.71 6.29a1 1 0 0 0-1.42 0l-2.3 2.29-1.58-1.58 2.29-2.3a1 1 0 0 0 0-1.41 4.5 4.5 0 0 0-5.86 5.91l-7.55 7.55a2.12 2.12 0 1 0 3 3l7.55-7.55a4.5 4.5 0 0 0 5.87-5.91Z" />
            <path d="m14.88 12.71-2.17 2.17 4.58 4.58a2.12 2.12 0 0 0 3-3l-5.41-3.75ZM9.71 8.29l-2.3-2.3 1.15-1.15a1 1 0 0 0 0-1.41L7.15 2.01a1 1 0 0 0-1.41 0L2.29 5.46a1 1 0 0 0 0 1.42L3.7 8.29a1 1 0 0 0 1.42 0l1.15-1.15 2.3 2.3 1.14-1.15Z" />
          </svg>
        </div>

        <h2 className="mt-4 text-2xl font-medium tracking-tight text-heading sm:text-[26px]">
          Coming Soon
        </h2>

        <p className="mt-2 text-sm font-medium text-slate-500">
          {featureLabel}
        </p>

        <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-500 sm:text-[13px]">
          We&apos;re putting the finishing touches on this feature. Check back
          soon.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go Back</span>
          </button>

          <Link
            to="/client/dashboard"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-accent px-5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Back to Dashboard
          </Link>
        </div>
      </section>
    </div>
  )
}
