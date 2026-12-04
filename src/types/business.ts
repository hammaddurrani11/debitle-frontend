export type BusinessProfileTab = 'business-details' | 'key-dates' | 'users'

export type DuplicateHandlingAction = 'delete' | 'flag'

export interface BusinessDetailsFormValues {
  businessName: string
  businessShortName: string
  industry: string
  documentInbox: string
  businessType: string
  registrationNumber: string
  country: string
  baseCurrency: string
  reportingCurrency: string
  postalCode: string
  contactNumber: string
  website: string
  address: string
}

export type KeyDatePeriod = 'Annually' | 'Quarterly' | 'Monthly' | 'Half-Yearly'

export type KeyDateStatus = 'Completed' | 'Pending' | 'Overdue'

export interface KeyDateRecord {
  id: string
  requirement: string
  dueDate: string
  reportingPeriod: KeyDatePeriod
  overdueFlag: string
  status: KeyDateStatus
}

export interface ForwardingInboxRecord {
  id: string
  shortName: string
  email: string
}

export interface BusinessUserRecord {
  id: string
  name: string
  email: string
  access: string
  roleStatus: 'Active' | 'Inactive'
  lastLoginDate: string
}

export type ExtractionSettingKey =
  | 'duplicateFiles'
  | 'duplicateData'
  | 'supplierStatementToInvoices'

export interface NewBusinessFormValues {
  businessName: string
  organizationType: string
  shortName: string
  documentInbox: string
  businessType: string
  contactNumber: string
  country: string
  baseCurrency: string
  cityState: string
}

export interface BusinessEntityRecord {
  id: string
  businessName: string
  shortName: string
  documentInbox: string
  industry: string
  contactNumber: string
  country: string
  cityState: string
  baseCurrency: string
}

export type SubscriptionTab =
  | 'subscription-details'
  | 'billing-history'
  | 'users'
  | 'renewal'

export interface BillingHistoryRecord {
  invoiceNumber: string
  invoiceDate: string
  plan: string
  amount: string
  status: 'Paid' | 'Pending'
}
