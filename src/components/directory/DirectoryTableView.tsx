import { Trash2, type LucideIcon } from 'lucide-react'
import { useCallback, useMemo, useRef, useState, type FormEvent } from 'react'
import { DataTable, type TableColumn } from '../table/DataTable'
import { StatusBanner } from '../ui/StatusBanner'
import type { DirectoryEntry, DirectoryStatus } from '../../types/documents'
import { isValidEmail } from '../../utils/validation'
import { DirectoryEntryModal } from './DirectoryEntryModal'

export interface DirectoryFieldConfig {
  key: string
  label: string
  type?: 'text' | 'email' | 'password' | 'select'
  placeholder?: string
  options?: readonly string[]
}

export interface DirectoryTableViewProps {
  title: string
  subtitle: string
  icon: LucideIcon
  addButtonLabel: string
  importButtonLabel: string
  saveButtonLabel: string
  itemSingularLabel: string
  fields: readonly DirectoryFieldConfig[]
  initialEntries?: readonly DirectoryEntry[]
  addMode?: 'inline' | 'modal'
  modalTitle?: string
  modalSubtitle?: string
  defaultStatus?: DirectoryStatus | ''
}

function buildEmptyFieldValues(
  fields: readonly DirectoryFieldConfig[],
): Record<string, string> {
  return Object.fromEntries(fields.map((field) => [field.key, '']))
}

/**
 * Reusable variable-column directory view shared across Contacts, Chart of Accounts, and Payment Methods.
 */
export function DirectoryTableView({
  title,
  subtitle,
  icon: Icon,
  addButtonLabel,
  importButtonLabel,
  saveButtonLabel,
  itemSingularLabel,
  fields,
  initialEntries = [],
  addMode = 'inline',
  modalTitle,
  modalSubtitle = '',
  defaultStatus,
}: DirectoryTableViewProps) {
  const resolvedDefaultStatus: DirectoryStatus | '' =
    defaultStatus !== undefined
      ? defaultStatus
      : addMode === 'modal'
        ? ''
        : 'Active'
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [entries, setEntries] = useState<DirectoryEntry[]>(() => [
    ...initialEntries,
  ])
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(() =>
    buildEmptyFieldValues(fields),
  )
  const [statusValue, setStatusValue] = useState<DirectoryStatus | ''>(
    resolvedDefaultStatus,
  )
  const [formError, setFormError] = useState<string | null>(null)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const primaryField = fields[0]

  const handleDeleteEntry = useCallback(
    (id: string) => {
      setEntries((prev) => prev.filter((item) => item.id !== id))
      setSelectedId((prev) => (prev === id ? null : prev))
      setStatusNotice(`${itemSingularLabel} deleted.`)
    },
    [itemSingularLabel],
  )

  const columns: readonly TableColumn<DirectoryEntry>[] = useMemo(() => {
    const dataColumns: TableColumn<DirectoryEntry>[] = fields.map((field) => ({
      key: field.key,
      header: field.label,
      render: (row) => row.values[field.key] ?? '—',
    }))

    return [
      ...dataColumns,
      {
        key: 'status',
        header: 'Status',
        render: (row) => (
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              row.status === 'Active'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {row.status}
          </span>
        ),
      },
      {
        key: 'action',
        header: 'Action',
        align: 'center',
        render: (row) => {
          const rowName = primaryField
            ? row.values[primaryField.key] || itemSingularLabel
            : itemSingularLabel
          return (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleDeleteEntry(row.id)
              }}
              aria-label={`Delete ${rowName}`}
              className="inline-flex cursor-pointer items-center justify-center rounded p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )
        },
      },
    ]
  }, [fields, handleDeleteEntry, itemSingularLabel, primaryField])

  const handleAddSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (primaryField && !(fieldValues[primaryField.key] ?? '').trim()) {
      setFormError(`Please enter ${primaryField.label.toLowerCase()}.`)
      return
    }

    const emailField = fields.find((f) => f.type === 'email')
    if (emailField) {
      const emailVal = (fieldValues[emailField.key] ?? '').trim()
      if (emailVal && !isValidEmail(emailVal)) {
        setFormError(`Please enter a valid ${emailField.label.toLowerCase()}.`)
        return
      }
    }

    const normalizedValues = Object.fromEntries(
      fields.map((field) => [
        field.key,
        (fieldValues[field.key] ?? '').trim() || '—',
      ]),
    )

    const nextEntry: DirectoryEntry = {
      id: `${itemSingularLabel.toLowerCase()}-${Date.now()}`,
      values: normalizedValues,
      status: statusValue || 'Active',
    }

    const createdName = primaryField
      ? normalizedValues[primaryField.key]
      : itemSingularLabel

    setEntries((prev) => [nextEntry, ...prev])
    setFieldValues(buildEmptyFieldValues(fields))
    setStatusValue(resolvedDefaultStatus)
    setFormError(null)
    setShowAddForm(false)
    setPage(1)
    setStatusNotice(`Added "${createdName}".`)
  }

  const handleCloseForm = () => {
    setShowAddForm(false)
    setFormError(null)
  }

  const formGridCols =
    fields.length <= 2
      ? 'lg:grid-cols-3'
      : fields.length <= 4
        ? 'lg:grid-cols-5'
        : 'lg:grid-cols-3 xl:grid-cols-6'

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            setStatusNotice(
              `Selected "${file.name}" for ${title.toLowerCase()} import.`,
            )
          }
          e.target.value = ''
        }}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-2.5">
          <div
            className="flex h-9 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-white shadow-xs"
            aria-hidden="true"
          >
            <Icon className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-medium text-heading">{title}</h1>
            <p className="mt-0.5 text-[11.5px] text-slate-500">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <button
            type="button"
            onClick={() => {
              setShowAddForm((prev) => !prev)
              setFormError(null)
            }}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            {addButtonLabel}
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            {importButtonLabel}
          </button>

          <button
            type="button"
            disabled={!selectedId}
            onClick={() => {
              if (selectedId) handleDeleteEntry(selectedId)
            }}
            className="inline-flex h-8 min-w-[76px] cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-accent/50"
          >
            Delete
          </button>
        </div>
      </div>

      {showAddForm && addMode === 'modal' && (
        <DirectoryEntryModal
          title={modalTitle ?? title}
          subtitle={modalSubtitle}
          fields={fields}
          fieldValues={fieldValues}
          statusValue={statusValue}
          error={formError}
          onFieldChange={(key, value) => {
            setFieldValues((prev) => ({ ...prev, [key]: value }))
            if (formError) setFormError(null)
          }}
          onStatusChange={(nextStatus) => {
            setStatusValue(nextStatus)
            if (formError) setFormError(null)
          }}
          onClose={handleCloseForm}
          onSubmit={handleAddSubmit}
        />
      )}

      {showAddForm && addMode === 'inline' && (
        <form
          onSubmit={handleAddSubmit}
          noValidate
          className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
        >
          <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${formGridCols}`}>
            {fields.map((field) => (
              <div key={field.key}>
                <label htmlFor={`dir-${field.key}`} className="sr-only">
                  {field.label}
                </label>
                <input
                  id={`dir-${field.key}`}
                  type={field.type ?? 'text'}
                  value={fieldValues[field.key] ?? ''}
                  onChange={(e) => {
                    setFieldValues((prev) => ({
                      ...prev,
                      [field.key]: e.target.value,
                    }))
                    if (formError) setFormError(null)
                  }}
                  placeholder={field.label}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-accent"
                />
              </div>
            ))}

            <div>
              <label htmlFor="dir-status" className="sr-only">
                Status
              </label>
              <select
                id="dir-status"
                value={statusValue}
                onChange={(e) =>
                  setStatusValue(e.target.value as DirectoryStatus)
                }
                className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none focus:border-accent"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {formError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-600">
              {formError}
            </p>
          )}

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="h-8 cursor-pointer rounded-md border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:text-accent"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-8 cursor-pointer rounded-md bg-accent px-4 text-xs font-medium text-white hover:bg-accent-hover"
            >
              {saveButtonLabel}
            </button>
          </div>
        </form>
      )}

      {statusNotice && (
        <StatusBanner
          message={statusNotice}
          onDismiss={() => setStatusNotice(null)}
        />
      )}

      <DataTable
        columns={columns}
        data={entries}
        getRowKey={(row) => row.id}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize)
          setPage(1)
        }}
        minWidthClass={
          fields.length <= 2
            ? 'min-w-[520px]'
            : fields.length > 4
              ? 'min-w-[780px]'
              : 'min-w-[680px]'
        }
        emptyFillerRows={4}
        hidePaginationWhenEmpty
        selectedRowKey={selectedId}
        onRowClick={(row) =>
          setSelectedId((prev) => (prev === row.id ? null : row.id))
        }
      />
    </div>
  )
}
