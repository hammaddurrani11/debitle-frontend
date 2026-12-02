import { Trash2 } from 'lucide-react'
import { InvoiceDocumentsView } from '../../components/documents/InvoiceDocumentsView'
import type { RecycleBinRecord } from '../../types/documents'

interface RecycleBinPageProps {
  documents?: readonly RecycleBinRecord[]
}

/**
 * Client Recycle Bin page reusing the shared invoice/document table layout.
 */
export function RecycleBinPage({ documents = [] }: RecycleBinPageProps) {
  return (
    <InvoiceDocumentsView
      title="Recycle Bin"
      subtitle="All Recycle Bin Documents are automatically deleted after 90 Days."
      iconBadge={<Trash2 className="h-4 w-4" strokeWidth={1.9} />}
      exportFilename="recycle-bin.csv"
      itemLabel="recycle bin"
      documents={documents}
    />
  )
}
