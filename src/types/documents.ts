export type InvoiceTabKey = 'all' | 'new' | 'processed' | 'approved' | 'reports'

export type DocumentStatus = 'New' | 'Processing' | 'Processed' | 'Approved'

export interface InvoiceDocumentRecord {
  docId: string
  docType: string
  supplierName: string
  invoiceDate: string
  amountInvCurrency: string
  amountBaseCurrency: string
  category: string
  paymentMethod: string
  status: DocumentStatus
  fileName: string
}

export type SaleInvoiceRecord = InvoiceDocumentRecord
export type PurchaseInvoiceRecord = InvoiceDocumentRecord
export type OtherDocumentRecord = InvoiceDocumentRecord
export type RecycleBinRecord = InvoiceDocumentRecord

export type DirectoryStatus = 'Active' | 'Inactive'
export type ContactStatus = DirectoryStatus

export interface DirectoryEntry {
  id: string
  values: Record<string, string>
  status: DirectoryStatus
}

export interface ContactRecord {
  id: string
  contactName: string
  defaultCategory: string
  defaultPaymentMethod: string
  defaultVatGstRate: string
  status: ContactStatus
}

export interface ChartOfAccountRecord {
  id: string
  accountName: string
  accountCode: string
  accountType: string
  defaultVatGstRate: string
  status: DirectoryStatus
}

export interface PaymentMethodRecord {
  id: string
  displayName: string
  bankName: string
  email: string
  defaultCurrency: string
  paymentType: string
  status: DirectoryStatus
}

export interface VatGstRateRecord {
  id: string
  name: string
  rate: string
  status: DirectoryStatus
}
