interface StatusBannerProps {
  message: string
  onDismiss: () => void
}

/**
 * Dismissible inline feedback banner used across client portal pages.
 */
export function StatusBanner({ message, onDismiss }: StatusBannerProps) {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-100 bg-sky-50/70 px-4 py-2 text-xs font-medium text-accent"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="cursor-pointer underline hover:text-accent-hover"
      >
        Dismiss
      </button>
    </div>
  )
}
