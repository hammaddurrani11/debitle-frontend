import { Landmark } from 'lucide-react'
import { ComingSoonView } from '../../components/ui/ComingSoonView'

/**
 * Client Bank Statements page matching the Coming Soon layout.
 */
export function BankStatementsPage() {
  return (
    <ComingSoonView
      title="Bank Statements"
      subtitle="View and manage your uploaded bank statements."
      featureLabel="Bank Statements"
      icon={Landmark}
    />
  )
}
