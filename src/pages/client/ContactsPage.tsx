import { Contact } from 'lucide-react'
import { useMemo } from 'react'
import {
  DirectoryTableView,
  type DirectoryFieldConfig,
} from '../../components/directory/DirectoryTableView'
import type { ContactRecord, DirectoryEntry } from '../../types/documents'

interface ContactsPageProps {
  initialContacts?: readonly ContactRecord[]
}

const CONTACT_FIELDS: readonly DirectoryFieldConfig[] = [
  { key: 'contactName', label: 'Contact Name' },
  { key: 'defaultCategory', label: 'Default Category' },
  { key: 'defaultPaymentMethod', label: 'Default Payment Method' },
  { key: 'defaultVatGstRate', label: 'Default Vat/Gst Rate' },
]

/**
 * Client Contacts page built on the shared directory layout.
 */
export function ContactsPage({ initialContacts = [] }: ContactsPageProps) {
  const entries: DirectoryEntry[] = useMemo(
    () =>
      initialContacts.map((item) => ({
        id: item.id,
        values: {
          contactName: item.contactName,
          defaultCategory: item.defaultCategory,
          defaultPaymentMethod: item.defaultPaymentMethod,
          defaultVatGstRate: item.defaultVatGstRate,
        },
        status: item.status,
      })),
    [initialContacts],
  )

  return (
    <DirectoryTableView
      title="Contact"
      subtitle="Here you can see all your contacts imported from all accounting software's"
      icon={Contact}
      addButtonLabel="Add Contacts"
      importButtonLabel="Import Contacts"
      saveButtonLabel="Save Contact"
      itemSingularLabel="Contact"
      fields={CONTACT_FIELDS}
      initialEntries={entries}
    />
  )
}
