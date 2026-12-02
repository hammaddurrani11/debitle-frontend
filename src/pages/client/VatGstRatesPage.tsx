import { BadgePercent } from 'lucide-react'
import { useMemo } from 'react'
import {
  DirectoryTableView,
  type DirectoryFieldConfig,
} from '../../components/directory/DirectoryTableView'
import type { DirectoryEntry, VatGstRateRecord } from '../../types/documents'

interface VatGstRatesPageProps {
  initialRates?: readonly VatGstRateRecord[]
}

const VAT_GST_FIELDS: readonly DirectoryFieldConfig[] = [
  { key: 'name', label: 'Vat/Gst Name', placeholder: 'VAT/GST Name' },
  { key: 'rate', label: 'Vat/Gst%', placeholder: 'VAT/GST%' },
]

/**
 * Client VAT/GST Rates page with dynamic 4-column table and Add Scheme modal.
 */
export function VatGstRatesPage({ initialRates = [] }: VatGstRatesPageProps) {
  const entries: DirectoryEntry[] = useMemo(
    () =>
      initialRates.map((item) => ({
        id: item.id,
        values: {
          name: item.name,
          rate: item.rate,
        },
        status: item.status,
      })),
    [initialRates],
  )

  return (
    <DirectoryTableView
      title="VAT/GST Rates"
      subtitle="Define your Vat/Gst Rates here."
      icon={BadgePercent}
      addButtonLabel="Add Vat/Gst Schemes"
      importButtonLabel="Import Vat/Gst Rates"
      saveButtonLabel="Save"
      itemSingularLabel="VAT/GST Rate"
      fields={VAT_GST_FIELDS}
      initialEntries={entries}
      addMode="modal"
      modalTitle="Add VAT/GST Scheme"
      modalSubtitle="Add new VAT/GST scheme from here."
      defaultStatus="Active"
    />
  )
}
