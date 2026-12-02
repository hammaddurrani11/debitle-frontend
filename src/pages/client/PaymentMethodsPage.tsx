import { CreditCard } from 'lucide-react'
import { useMemo } from 'react'
import {
  DirectoryTableView,
  type DirectoryFieldConfig,
} from '../../components/directory/DirectoryTableView'
import type {
  DirectoryEntry,
  PaymentMethodRecord,
} from '../../types/documents'

interface PaymentMethodsPageProps {
  initialMethods?: readonly PaymentMethodRecord[]
}

const PAYMENT_METHOD_FIELDS: readonly DirectoryFieldConfig[] = [
  { key: 'displayName', label: 'Display Name', placeholder: 'Display Name...' },
  { key: 'bankName', label: 'Bank Name', placeholder: 'Bank Name...' },
  { key: 'email', label: 'Email', type: 'email', placeholder: 'Email' },
  {
    key: 'defaultCurrency',
    label: 'Default Currency',
    type: 'select',
    placeholder: 'Default Currency',
    options: ['GBP', 'USD', 'EUR', 'AUD', 'CAD', 'AED', 'PKR'],
  },
  { key: 'paymentType', label: 'Payment Type', placeholder: 'Payment Type' },
]

/**
 * Client Payment Methods page with dynamic 7-column table and Add Method modal.
 */
export function PaymentMethodsPage({
  initialMethods = [],
}: PaymentMethodsPageProps) {
  const entries: DirectoryEntry[] = useMemo(
    () =>
      initialMethods.map((item) => ({
        id: item.id,
        values: {
          displayName: item.displayName,
          bankName: item.bankName,
          email: item.email,
          defaultCurrency: item.defaultCurrency,
          paymentType: item.paymentType,
        },
        status: item.status,
      })),
    [initialMethods],
  )

  return (
    <DirectoryTableView
      title="Payment Methods"
      subtitle="Here you can see all your imported payment methods from all accounting software's"
      icon={CreditCard}
      addButtonLabel="Add Method"
      importButtonLabel="Import Method"
      saveButtonLabel="Save"
      itemSingularLabel="Payment Method"
      fields={PAYMENT_METHOD_FIELDS}
      initialEntries={entries}
      addMode="modal"
      modalSubtitle="Add new payment method from here."
    />
  )
}
