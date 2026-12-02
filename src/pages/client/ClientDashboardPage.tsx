import {
  BarChart3,
  BookOpen,
  CloudUpload,
  Eye,
  FileSpreadsheet,
  FileText,
  Landmark,
  Receipt,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ConcentricProgressChart } from '../../components/dashboard/ConcentricProgressChart'
import { DashboardCard } from '../../components/dashboard/DashboardCard'
import { MonthlyAreaChart } from '../../components/dashboard/MonthlyAreaChart'
import { StatusBanner } from '../../components/ui/StatusBanner'
import {
  BOOKKEEPING_LEFT_COLUMN,
  BOOKKEEPING_RIGHT_COLUMN,
  INITIAL_DOCUMENT_SUMMARY_CARDS,
  INITIAL_PURCHASE_MONTHLY_SERIES,
  INITIAL_SALES_MONTHLY_SERIES,
  type BookkeepingInfoRow,
  type DocumentSummaryCardData,
  type MonthlyChartSeries,
} from '../../data/clientDashboard'

interface ClientDashboardPageProps {
  summaryCards?: readonly DocumentSummaryCardData[]
  purchaseSeries?: MonthlyChartSeries
  salesSeries?: MonthlyChartSeries
}

const CARD_META: Record<
  DocumentSummaryCardData['id'],
  { icon: LucideIcon; viewTo: string }
> = {
  'purchase-invoices': {
    icon: Receipt,
    viewTo: '/client/purchase-invoices',
  },
  'sales-invoices': {
    icon: FileSpreadsheet,
    viewTo: '/client/sale-invoices',
  },
  'bank-statements': {
    icon: Landmark,
    viewTo: '/client/bank-statements',
  },
  'other-documents': {
    icon: FileText,
    viewTo: '/client/other-documents',
  },
}

function BookkeepingColumn({ rows }: { rows: readonly BookkeepingInfoRow[] }) {
  return (
    <dl className="space-y-2.5">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 gap-0.5 sm:grid-cols-[175px_1fr] sm:items-center sm:gap-4"
        >
          <dt className="text-xs text-slate-500">{row.label}</dt>
          <dd className="min-w-0 break-all text-xs font-medium text-slate-800 sm:break-words">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * Main overview dashboard for the Client role with dynamic charts defaulting to 0.
 */
export function ClientDashboardPage({
  summaryCards = INITIAL_DOCUMENT_SUMMARY_CARDS,
  purchaseSeries = INITIAL_PURCHASE_MONTHLY_SERIES,
  salesSeries = INITIAL_SALES_MONTHLY_SERIES,
}: ClientDashboardPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadNotice, setUploadNotice] = useState<string | null>(null)
  const [activeUploadTarget, setActiveUploadTarget] = useState<string>('')

  const handleUploadTrigger = (cardTitle: string) => {
    setActiveUploadTarget(cardTitle)
    fileInputRef.current?.click()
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
            setUploadNotice(
              `Selected ${count} file${count > 1 ? 's' : ''} for ${activeUploadTarget}.`,
            )
          }
          e.target.value = ''
        }}
      />

      {uploadNotice && (
        <StatusBanner
          message={uploadNotice}
          onDismiss={() => setUploadNotice(null)}
        />
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const meta = CARD_META[card.id]
          return (
            <DashboardCard key={card.id} title={card.title} icon={meta.icon}>
              <div className="mt-2">
                <ConcentricProgressChart metrics={card.metrics} />
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-slate-50 pt-2.5 text-[11.5px] font-medium text-slate-600">
                <button
                  type="button"
                  onClick={() => handleUploadTrigger(card.title)}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent"
                >
                  <CloudUpload className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Upload Files</span>
                </button>
                <Link
                  to={meta.viewTo}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent"
                >
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>View Data</span>
                </Link>
              </div>
            </DashboardCard>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DashboardCard title={purchaseSeries.title} icon={BarChart3}>
          <div className="mt-3">
            <MonthlyAreaChart
              points={purchaseSeries.points}
              defaultHighlightId={purchaseSeries.defaultHighlightId}
            />
          </div>
        </DashboardCard>

        <DashboardCard title={salesSeries.title} icon={TrendingUp}>
          <div className="mt-3">
            <MonthlyAreaChart
              points={salesSeries.points}
              defaultHighlightId={salesSeries.defaultHighlightId}
            />
          </div>
        </DashboardCard>
      </div>

      <DashboardCard title="Key Bookkeeping Information" icon={BookOpen}>
        <div className="mt-4 grid grid-cols-1 gap-x-12 gap-y-2.5 lg:grid-cols-2">
          <BookkeepingColumn rows={BOOKKEEPING_LEFT_COLUMN} />
          <BookkeepingColumn rows={BOOKKEEPING_RIGHT_COLUMN} />
        </div>
      </DashboardCard>
    </div>
  )
}
