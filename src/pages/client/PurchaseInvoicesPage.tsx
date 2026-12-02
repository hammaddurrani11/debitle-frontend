import { Receipt } from 'lucide-react'
import { InvoiceDocumentsView } from '../../components/documents/InvoiceDocumentsView'
import type { PurchaseInvoiceRecord } from '../../types/documents'

interface PurchaseInvoicesPageProps {
  invoices?: readonly PurchaseInvoiceRecord[]
}

/**
 * Client Purchase Invoices page using the shared invoice workspace table.
 */
export function PurchaseInvoicesPage({
  invoices = [],
}: PurchaseInvoicesPageProps) {
  return (
    <InvoiceDocumentsView
      title="Purchase Invoices"
      subtitle="All expenses invoices, receipts & refunds documents"
      iconBadge={<Receipt className="h-4 w-4" strokeWidth={1.9} />}
      exportFilename="purchase-invoices.csv"
      itemLabel="purchase invoice"
      documents={invoices}
    />
  )
}
