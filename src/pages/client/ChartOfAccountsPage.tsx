import { PieChart } from 'lucide-react'
import { useMemo } from 'react'
import {
  DirectoryTableView,
  type DirectoryFieldConfig,
} from '../../components/directory/DirectoryTableView'
import type {
  ChartOfAccountRecord,
  DirectoryEntry,
} from '../../types/documents'

interface ChartOfAccountsPageProps {
  initialAccounts?: readonly ChartOfAccountRecord[]
}

const ACCOUNT_FIELDS: readonly DirectoryFieldConfig[] = [
  { key: 'accountName', label: 'Account Name' },
  { key: 'accountCode', label: 'Account Code' },
  { key: 'accountType', label: 'Account Type' },
  { key: 'defaultVatGstRate', label: 'Default Vat/Gst Rate' },
]

/**
 * Client Chart of Accounts page sharing the directory layout.
 */
export function ChartOfAccountsPage({
  initialAccounts = [],
}: ChartOfAccountsPageProps) {
  const entries: DirectoryEntry[] = useMemo(
    () =>
      initialAccounts.map((item) => ({
        id: item.id,
        values: {
          accountName: item.accountName,
          accountCode: item.accountCode,
          accountType: item.accountType,
          defaultVatGstRate: item.defaultVatGstRate,
        },
        status: item.status,
      })),
    [initialAccounts],
  )

  return (
    <DirectoryTableView
      title="Chart of Accounts"
      subtitle="Here you can see all your chart of accounts imported from all accounting software's"
      icon={PieChart}
      addButtonLabel="Add Accounts"
      importButtonLabel="Import Accounts"
      saveButtonLabel="Save Account"
      itemSingularLabel="Account"
      fields={ACCOUNT_FIELDS}
      initialEntries={entries}
    />
  )
}
