import {
  ArrowLeftRight,
  Check,
  Columns3,
  Eye,
  FileDown,
  FilePlus2,
  Filter,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { DataTable, type TableColumn } from '../table/DataTable'
import { StatusBanner } from '../ui/StatusBanner'
import type {
  InvoiceDocumentRecord,
  InvoiceTabKey,
} from '../../types/documents'

export interface InvoiceDocumentsViewProps {
  title: string
  subtitle: string
  iconBadge: ReactNode
  exportFilename: string
  itemLabel: string
  documents?: readonly InvoiceDocumentRecord[]
}

interface TabOption {
  key: InvoiceTabKey
  label: string
}

interface ActionButtonConfig {
  id: string
  label: string
  icon: LucideIcon
}

const INVOICE_TABS: readonly TabOption[] = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'processed', label: 'Processed' },
  { key: 'approved', label: 'Approved' },
  { key: 'reports', label: 'Reports' },
]

const PRIMARY_TOOLBAR_ACTIONS: readonly ActionButtonConfig[] = [
  { id: 'approve', label: 'Approve', icon: Check },
  { id: 'bulk-edits', label: 'Bulk Edits', icon: Pencil },
  { id: 'columns', label: 'Columns', icon: Columns3 },
  { id: 'transfer', label: 'Transfer', icon: ArrowLeftRight },
]

const SECONDARY_TOOLBAR_ACTIONS: readonly ActionButtonConfig[] = [
  { id: 'add-files', label: 'Add Files', icon: FilePlus2 },
  { id: 'export-csv', label: 'Export CSV', icon: FileDown },
  { id: 'refresh', label: 'Refresh', icon: RefreshCw },
  { id: 'filter', label: 'Filter', icon: Filter },
  { id: 'delete', label: 'Delete', icon: Trash2 },
]

const TOOLBAR_BUTTON_CLASS =
  'inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-accent-hover'

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

function downloadCsv(
  rows: readonly InvoiceDocumentRecord[],
  columns: readonly TableColumn<InvoiceDocumentRecord>[],
  filename: string,
): void {
  const exportableColumns = columns.filter((col) => col.key !== 'actions')
  const headers = exportableColumns.map((col) =>
    escapeCsvCell(col.subHeader ? `${col.header} (${col.subHeader})` : col.header),
  )

  const lines = [
    headers.join(','),
    ...rows.map((row) =>
      exportableColumns
        .map((col) => {
          const val = row[col.key as keyof InvoiceDocumentRecord]
          return escapeCsvCell(val !== undefined ? String(val) : '')
        })
        .join(','),
    ),
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/**
 * Shared invoice workspace view with status tabs, action toolbars, and dynamic multi-column table.
 */
export function InvoiceDocumentsView({
  title,
  subtitle,
  iconBadge,
  exportFilename,
  itemLabel,
  documents = [],
}: InvoiceDocumentsViewProps) {
  const searchInputId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [activeTab, setActiveTab] = useState<InvoiceTabKey>('new')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null)
  const [showFilterBar, setShowFilterBar] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showColumnMenu, setShowColumnMenu] = useState(false)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const columns: readonly TableColumn<InvoiceDocumentRecord>[] = useMemo(
    () => [
      { key: 'docId', header: 'Doc Id', render: (row) => row.docId },
      { key: 'docType', header: 'Doc Type', render: (row) => row.docType },
      {
        key: 'supplierName',
        header: 'Supplier Name',
        render: (row) => row.supplierName,
      },
      {
        key: 'invoiceDate',
        header: 'Invoice Date',
        render: (row) => row.invoiceDate,
      },
      {
        key: 'amountInvCurrency',
        header: 'Amount',
        subHeader: 'Inv. Currency',
        render: (row) => row.amountInvCurrency,
      },
      {
        key: 'amountBaseCurrency',
        header: 'Amount',
        subHeader: 'Base Currency',
        render: (row) => row.amountBaseCurrency,
      },
      { key: 'category', header: 'Category', render: (row) => row.category },
      {
        key: 'paymentMethod',
        header: 'Payment Method',
        render: (row) => row.paymentMethod,
      },
      {
        key: 'status',
        header: 'Status',
        render: (row) => (
          <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-accent">
            {row.status}
          </span>
        ),
      },
      { key: 'fileName', header: 'File Name', render: (row) => row.fileName },
      {
        key: 'actions',
        header: 'Actions',
        align: 'center',
        render: (row) => (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setStatusNotice(`Viewing document ${row.docId}.`)
            }}
            aria-label={`View ${row.docId}`}
            className="inline-flex cursor-pointer items-center justify-center rounded p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-accent"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        ),
      },
    ],
    [],
  )

  const [visibleColumnKeys, setVisibleColumnKeys] = useState<string[]>(() =>
    columns.map((col) => col.key),
  )

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return documents.filter((item) => {
      if (activeTab !== 'all' && activeTab !== 'reports') {
        if (item.status.toLowerCase() !== activeTab) return false
      }
      if (!query) return true
      return (
        item.docId.toLowerCase().includes(query) ||
        item.supplierName.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.fileName.toLowerCase().includes(query)
      )
    })
  }, [documents, activeTab, searchQuery])

  const handleToggleColumn = (columnKey: string) => {
    setVisibleColumnKeys((prev) => {
      if (prev.includes(columnKey)) {
        return prev.length > 1 ? prev.filter((key) => key !== columnKey) : prev
      }
      return [...prev, columnKey]
    })
  }

  const handleActionClick = (actionId: string) => {
    if (actionId === 'columns') {
      setShowColumnMenu((prev) => !prev)
      return
    }
    if (actionId === 'filter') {
      setShowFilterBar((prev) => !prev)
      return
    }
    if (actionId === 'add-files') {
      fileInputRef.current?.click()
      return
    }
    if (actionId === 'export-csv') {
      const activeCols = columns.filter((col) =>
        visibleColumnKeys.includes(col.key),
      )
      downloadCsv(filteredDocuments, activeCols, exportFilename)
      setStatusNotice('Exported CSV file.')
      return
    }
    if (actionId === 'refresh') {
      setPage(1)
      setStatusNotice('Table refreshed.')
      return
    }
    setStatusNotice(
      filteredDocuments.length === 0
        ? 'No records available for this action.'
        : `Triggered "${actionId}" action.`,
    )
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          const count = e.target.files?.length ?? 0
          if (count > 0) {
            setStatusNotice(
              `Selected ${count} ${itemLabel} file${count > 1 ? 's' : ''} for upload.`,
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
            {iconBadge}
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-medium text-heading">{title}</h1>
            <p className="mt-0.5 text-[11.5px] text-slate-500">{subtitle}</p>
          </div>
        </div>

        <div className="relative flex flex-wrap items-center gap-2 lg:justify-end">
          {PRIMARY_TOOLBAR_ACTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleActionClick(id)}
              aria-expanded={id === 'columns' ? showColumnMenu : undefined}
              className={TOOLBAR_BUTTON_CLASS}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{label}</span>
            </button>
          ))}

          {showColumnMenu && (
            <div className="absolute top-full right-0 z-20 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
              <p className="mb-2 text-xs font-medium text-heading">
                Visible Columns
              </p>
              <div className="max-h-56 space-y-1.5 overflow-y-auto">
                {columns.map((col) => {
                  const checked = visibleColumnKeys.includes(col.key)
                  const label = col.subHeader
                    ? `${col.header} (${col.subHeader})`
                    : col.header
                  return (
                    <label
                      key={col.key}
                      className="flex cursor-pointer items-center gap-2 text-xs text-slate-700"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleColumn(col.key)}
                        className="accent-accent"
                      />
                      <span>{label}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={`${title} status filters`}
          className="flex flex-wrap items-center gap-2"
        >
          {INVOICE_TABS.map((tab) => {
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.key)
                  setPage(1)
                }}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border border-accent bg-accent text-white shadow-xs'
                    : 'border border-slate-200/80 bg-white text-slate-600 hover:border-accent/40 hover:text-accent'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          {SECONDARY_TOOLBAR_ACTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleActionClick(id)}
              aria-expanded={id === 'filter' ? showFilterBar : undefined}
              className={TOOLBAR_BUTTON_CLASS}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {showFilterBar && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-3">
          <Search className="h-4 w-4 text-slate-400" />
          <label htmlFor={searchInputId} className="sr-only">
            Filter {title}
          </label>
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Search by Doc Id, Supplier Name, Category, or File Name..."
            className="min-w-[200px] flex-1 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="cursor-pointer text-xs font-medium text-accent hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {statusNotice && (
        <StatusBanner
          message={statusNotice}
          onDismiss={() => setStatusNotice(null)}
        />
      )}

      <DataTable
        columns={columns}
        data={filteredDocuments}
        getRowKey={(row) => row.docId}
        visibleColumnKeys={visibleColumnKeys}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(nextSize) => {
          setPageSize(nextSize)
          setPage(1)
        }}
        selectedRowKey={selectedDocId}
        onRowClick={(row) =>
          setSelectedDocId((prev) => (prev === row.docId ? null : row.docId))
        }
      />
    </div>
  )
}
