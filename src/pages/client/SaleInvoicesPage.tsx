import { InvoiceDocumentsView } from '../../components/documents/InvoiceDocumentsView'
import type { SaleInvoiceRecord } from '../../types/documents'

interface SaleInvoicesPageProps {
  invoices?: readonly SaleInvoiceRecord[]
}

/**
 * Client Sale Invoices page using the shared invoice workspace table.
 */
export function SaleInvoicesPage({ invoices = [] }: SaleInvoicesPageProps) {
  return (
    <InvoiceDocumentsView
      title="Sale Invoices"
      subtitle="All expenses invoices, receipts & refunds documents"
      iconBadge={<span className="text-sm font-semibold">$</span>}
      exportFilename="sale-invoices.csv"
      itemLabel="sale invoice"
      documents={invoices}
    />
  )
}
