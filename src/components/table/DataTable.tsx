import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export interface TableColumn<T> {
  key: string
  header: string
  subHeader?: string
  align?: 'left' | 'center' | 'right'
  minWidthClass?: string
  render: (row: T) => ReactNode
}

interface DataTableProps<T> {
  columns: readonly TableColumn<T>[]
  data: readonly T[]
  getRowKey: (row: T) => string
  visibleColumnKeys?: readonly string[]
  page: number
  pageSize: number
  onPageChange: (nextPage: number) => void
  onPageSizeChange: (nextSize: number) => void
  pageSizeOptions?: readonly number[]
  emptyFillerRows?: number
  minWidthClass?: string
  showPagination?: boolean
  hidePaginationWhenEmpty?: boolean
  selectedRowKey?: string | null
  onRowClick?: (row: T) => void
}

const DEFAULT_PAGE_SIZES = [5, 10, 25, 50] as const

function getAlignClass(align: 'left' | 'center' | 'right' = 'left'): string {
  if (align === 'center') return 'text-center'
  if (align === 'right') return 'text-right'
  return 'text-left'
}

/**
 * Reusable responsive multi-column HTML table with pagination and empty-state grid rows.
 */
export function DataTable<T>({
  columns,
  data,
  getRowKey,
  visibleColumnKeys,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZES,
  emptyFillerRows = 9,
  minWidthClass = 'min-w-[920px]',
  showPagination = true,
  hidePaginationWhenEmpty = false,
  selectedRowKey,
  onRowClick,
}: DataTableProps<T>) {
  const activeColumns = visibleColumnKeys
    ? columns.filter((col) => visibleColumnKeys.includes(col.key))
    : columns

  const totalCount = data.length
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const startIndex = (safePage - 1) * pageSize
  const pageRows = showPagination
    ? data.slice(startIndex, startIndex + pageSize)
    : data
  const shouldRenderPagination =
    showPagination && (!hidePaginationWhenEmpty || totalCount > 0)

  const rangeStart = totalCount === 0 ? 0 : startIndex + 1
  const rangeEnd = totalCount === 0 ? 0 : startIndex + pageRows.length
  const resultsSummary =
    totalCount === 0
      ? 'Showing 0 of 0 results'
      : `Showing ${rangeStart}-${rangeEnd} of ${totalCount} results`

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div className="overflow-x-auto">
          <table className={`w-full ${minWidthClass} border-collapse text-left`}>
            <thead>
              <tr className="bg-accent text-white">
                {activeColumns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className={`px-3.5 py-3 align-middle text-[11.5px] font-medium whitespace-nowrap ${getAlignClass(column.align)} ${column.minWidthClass ?? ''}`}
                  >
                    <span className="block leading-tight">{column.header}</span>
                    {column.subHeader && (
                      <span className="mt-0.5 block text-[10px] font-normal text-sky-100/85 leading-tight">
                        {column.subHeader}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {pageRows.length > 0
                ? pageRows.map((row) => {
                    const rowKey = getRowKey(row)
                    const isSelected = selectedRowKey === rowKey
                    return (
                      <tr
                        key={rowKey}
                        onClick={onRowClick ? () => onRowClick(row) : undefined}
                        className={`transition-colors ${
                          onRowClick ? 'cursor-pointer' : ''
                        } ${
                          isSelected
                            ? 'bg-sky-50/70'
                            : 'hover:bg-slate-50/80'
                        }`}
                      >
                        {activeColumns.map((column) => (
                          <td
                            key={column.key}
                            className={`px-3.5 py-3 align-middle whitespace-nowrap ${getAlignClass(column.align)}`}
                          >
                            {column.render(row)}
                          </td>
                        ))}
                      </tr>
                    )
                  })
                : Array.from({ length: emptyFillerRows }, (_, rowIdx) => (
                    <tr key={`empty-row-${rowIdx}`} className="h-10">
                      <td colSpan={Math.max(1, activeColumns.length)} />
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>

      {shouldRenderPagination && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-600">{resultsSummary}</p>

          <div className="flex items-center gap-2">
            <div className="relative">
              <label htmlFor="table-page-size" className="sr-only">
                Rows per page
              </label>
              <select
                id="table-page-size"
                value={pageSize}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                className="h-8 appearance-none rounded-md border border-slate-200 bg-white pr-7 pl-2.5 text-xs font-medium text-slate-700 outline-none transition focus:border-accent"
              >
                {pageSizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option} Per Page
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={() => onPageChange(safePage - 1)}
              disabled={safePage <= 1 || totalCount === 0}
              aria-label="Previous page"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onPageChange(safePage + 1)}
              disabled={safePage >= totalPages || totalCount === 0}
              aria-label="Next page"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
