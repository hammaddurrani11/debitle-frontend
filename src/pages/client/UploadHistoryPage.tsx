import { History } from 'lucide-react'
import { ComingSoonView } from '../../components/ui/ComingSoonView'

/**
 * Client Upload History page matching the Coming Soon layout.
 */
export function UploadHistoryPage() {
  return (
    <ComingSoonView
      title="Upload History"
      subtitle="Track and review all your recent document uploads."
      featureLabel="Upload History"
      icon={History}
    />
  )
}
