import { Database } from 'lucide-react'
import { useState } from 'react'
import { StatusBanner } from '../../components/ui/StatusBanner'

interface IntegrationProvider {
  id: 'xero' | 'quickbooks' | 'api'
  label: string
  buttonText: string
}

const INTEGRATION_PROVIDERS: readonly IntegrationProvider[] = [
  { id: 'xero', label: 'Xero', buttonText: 'Connect to Xero' },
  {
    id: 'quickbooks',
    label: 'QuickBooks Online',
    buttonText: 'Connect to QuickBooks',
  },
  { id: 'api', label: 'Custom API', buttonText: 'Connect via API' },
]

/**
 * Client Integration Data page matching the accounting software connection layout.
 */
export function IntegrationDataPage() {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
          <Database className="h-7 w-7" strokeWidth={1.9} />
        </span>
        <div className="leading-tight">
          <h1 className="text-lg font-medium text-heading">Integration Data</h1>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            Integrate Debitle with an online accounting software.
          </p>
        </div>
      </div>

      {selectedProvider && (
        <StatusBanner
          message={`Initiated ${selectedProvider} integration setup.`}
          onDismiss={() => setSelectedProvider(null)}
        />
      )}

      <section className="w-full rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <h2 className="text-[15px] font-medium text-heading">
          Select an accounting software for integration
        </h2>

        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          {INTEGRATION_PROVIDERS.map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => setSelectedProvider(provider.label)}
              className="inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-white transition-colors hover:bg-accent-hover sm:w-[172px]"
            >
              {provider.buttonText}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-2.5 text-xs leading-relaxed text-slate-600">
          <h3 className="text-sm font-medium text-heading">Note:</h3>

          <p>
            If you intend to export invoices &amp; receipts from Debitle to
            Xero or QuickBooks Online, please integrate using the relevant
            integration links above.
          </p>

          <p>
            You can continue using Debitle without integration if you intend to
            use Debitle for:
          </p>

          <ul className="list-disc space-y-1 pl-5">
            <li>
              Bank Statements data extraction only. You can download data in
              compatible CSV/Excel formats.
            </li>
            <li>
              Invoice or Receipts data extraction while using accounting
              software other than Xero or QuickBooks Online, or if you
              don&apos;t have an accounting software, you can download data in
              CSV/Excel formats.
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
