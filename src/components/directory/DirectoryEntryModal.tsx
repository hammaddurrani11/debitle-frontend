import { ChevronDown } from 'lucide-react'
import { useEffect, useId, type FormEvent } from 'react'
import type { DirectoryStatus } from '../../types/documents'
import type { DirectoryFieldConfig } from './DirectoryTableView'

interface DirectoryEntryModalProps {
  title: string
  subtitle?: string
  fields: readonly DirectoryFieldConfig[]
  fieldValues: Record<string, string>
  showStatus?: boolean
  columns?: 1 | 2
  statusValue?: DirectoryStatus | ''
  error: string | null
  onFieldChange: (key: string, value: string) => void
  onStatusChange?: (status: DirectoryStatus | '') => void
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

const INPUT_CLASS =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20'

/**
 * Centered blurred-backdrop modal for adding new directory records (e.g. Payment Methods).
 */
export function DirectoryEntryModal({
  title,
  subtitle,
  fields,
  fieldValues,
  showStatus = true,
  columns,
  statusValue = '',
  error,
  onFieldChange,
  onStatusChange,
  onClose,
  onSubmit,
}: DirectoryEntryModalProps) {
  const titleId = useId()
  const isSingleColumn = columns === 1 || (columns !== 2 && fields.length <= 2)
  const fieldSpanClass = isSingleColumn ? 'sm:col-span-2' : ''

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/15 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl"
      >
        <div className="bg-accent px-6 py-4 text-white sm:px-7">
          <h2 id={titleId} className="text-[17px] font-medium leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-sky-100/85">{subtitle}</p>
          )}
        </div>

        <form onSubmit={onSubmit} noValidate className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {fields.map((field, index) => {
              const value = fieldValues[field.key] ?? ''
              if (field.type === 'select') {
                return (
                  <div key={field.key} className={`relative ${fieldSpanClass}`}>
                    <label htmlFor={`modal-${field.key}`} className="sr-only">
                      {field.label}
                    </label>
                    <select
                      id={`modal-${field.key}`}
                      value={value}
                      onChange={(e) => onFieldChange(field.key, e.target.value)}
                      className={`h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pr-9 pl-3.5 text-xs outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20 ${
                        value ? 'text-slate-800' : 'text-slate-500'
                      }`}
                    >
                      <option value="">{field.placeholder ?? field.label}</option>
                      {(field.options ?? []).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                  </div>
                )
              }

              return (
                <div key={field.key} className={fieldSpanClass}>
                  <label htmlFor={`modal-${field.key}`} className="sr-only">
                    {field.label}
                  </label>
                  <input
                    id={`modal-${field.key}`}
                    type={field.type ?? 'text'}
                    autoFocus={index === 0}
                    value={value}
                    onChange={(e) => onFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder ?? field.label}
                    className={INPUT_CLASS}
                  />
                </div>
              )
            })}

            {showStatus && (
              <div className={`relative ${fieldSpanClass}`}>
                <label htmlFor="modal-status" className="sr-only">
                  Status
                </label>
                <select
                  id="modal-status"
                  value={statusValue}
                  onChange={(e) =>
                    onStatusChange?.(e.target.value as DirectoryStatus | '')
                  }
                  className={`h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white pr-9 pl-3.5 text-xs outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20 ${
                    statusValue ? 'text-slate-800' : 'text-slate-500'
                  }`}
                >
                  <option value="">Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="text-xs font-medium text-red-600 sm:col-span-2"
              >
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="h-10 w-full cursor-pointer rounded-md bg-slate-100 text-xs font-medium text-accent transition-colors hover:bg-slate-200/80"
            >
              Close
            </button>

            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-md bg-accent text-xs font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
