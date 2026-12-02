import { FileText } from 'lucide-react'
import { InvoiceDocumentsView } from '../../components/documents/InvoiceDocumentsView'
import type { OtherDocumentRecord } from '../../types/documents'

interface OtherDocumentsPageProps {
  documents?: readonly OtherDocumentRecord[]
}

/**
 * Client Other Documents page reusing the shared invoice/document table layout.
 */
export function OtherDocumentsPage({
  documents = [],
}: OtherDocumentsPageProps) {
  return (
    <InvoiceDocumentsView
      title="Other Documents"
      subtitle="All expenses invoices, receipts & refunds documents"
      iconBadge={<FileText className="h-4 w-4" strokeWidth={1.9} />}
      exportFilename="other-documents.csv"
      itemLabel="other document"
      documents={documents}
    />
  )
}
