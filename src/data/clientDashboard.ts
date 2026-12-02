export interface ProgressMetric {
  label: string
  percentage: number
  color: string
}

export interface DocumentSummaryCardData {
  id: 'purchase-invoices' | 'sales-invoices' | 'bank-statements' | 'other-documents'
  title: string
  metrics: readonly ProgressMetric[]
}

export interface MonthlyChartPoint {
  id: string
  label: string
  axisLabel?: string
  value: number
}

export interface MonthlyChartSeries {
  id: 'purchases' | 'sales'
  title: string
  defaultHighlightId?: string
  points: readonly MonthlyChartPoint[]
}

export interface BookkeepingInfoRow {
  label: string
  value: string
}

export const CLIENT_COMPANIES: readonly string[] = [
  'Globex Trading',
  'Northstar Retail Ltd',
  'Meridian Logistics',
]

export const CLIENT_PROFILE = {
  name: 'Zeeshan Ahmed',
  greeting: 'Welcome to',
  initials: 'ZA',
}

function createEmptyProgressMetrics(): readonly ProgressMetric[] {
  return [
    { label: 'Processing', percentage: 0, color: '#0CC2F2' },
    { label: 'Processed', percentage: 0, color: '#69DFF7' },
    { label: 'Approved', percentage: 0, color: '#A9F0C8' },
  ]
}

export const INITIAL_DOCUMENT_SUMMARY_CARDS: readonly DocumentSummaryCardData[] =
  [
    {
      id: 'purchase-invoices',
      title: 'Purchase Invoices',
      metrics: createEmptyProgressMetrics(),
    },
    {
      id: 'sales-invoices',
      title: 'Sales Invoices',
      metrics: createEmptyProgressMetrics(),
    },
    {
      id: 'bank-statements',
      title: 'Bank Statements',
      metrics: createEmptyProgressMetrics(),
    },
    {
      id: 'other-documents',
      title: 'Other Documents',
      metrics: createEmptyProgressMetrics(),
    },
  ]

function createEmptyMonthlySeries(): readonly MonthlyChartPoint[] {
  return [
    { id: 'aug', label: 'Aug 2022', axisLabel: 'Aug-2022', value: 0 },
    { id: 'sep', label: 'Sep 2022', axisLabel: 'Sep-2022', value: 0 },
    { id: 'oct', label: 'Oct 2022', axisLabel: 'Oct-2022', value: 0 },
    { id: 'nov', label: 'Nov 2022', axisLabel: 'Nov-2022', value: 0 },
    { id: 'dec', label: 'Dec 2022', axisLabel: 'Dec-2022', value: 0 },
    { id: 'jan', label: 'Jan 2023', axisLabel: 'Jan-2023', value: 0 },
    { id: 'feb', label: 'Feb 2023', axisLabel: 'Feb-2023', value: 0 },
    { id: 'mar', label: 'Mar 2023', axisLabel: 'Mar-2023', value: 0 },
    { id: 'apr', label: 'Apr 2023', axisLabel: 'Apr-2023', value: 0 },
  ]
}

export const INITIAL_PURCHASE_MONTHLY_SERIES: MonthlyChartSeries = {
  id: 'purchases',
  title: 'Purchase by Month Top 10 Suppliers',
  points: createEmptyMonthlySeries(),
}

export const INITIAL_SALES_MONTHLY_SERIES: MonthlyChartSeries = {
  id: 'sales',
  title: 'Sales by Month for Top 10 Customers',
  points: createEmptyMonthlySeries(),
}

export const BOOKKEEPING_LEFT_COLUMN: readonly BookkeepingInfoRow[] = [
  { label: 'Document Inbox', value: 'testing@app.receipt.receipt.bot.com' },
  { label: 'Base Currency', value: 'GBP' },
  { label: 'Last Document Upload Date', value: '15-Jun-2023' },
]

export const BOOKKEEPING_RIGHT_COLUMN: readonly BookkeepingInfoRow[] = [
  { label: 'Accounting Software', value: 'testing@app.receipt.receipt.bot.com' },
  { label: 'Integration', value: 'No Integration (Excel Output)' },
  { label: 'VAT/GST Status', value: 'Registered' },
]

export interface SettingsMenuItem {
  label: string
  to: string
  tone?: 'default' | 'danger'
}

export const SETTINGS_MENU_ITEMS: readonly SettingsMenuItem[] = [
  { label: 'Project Management', to: '/client/project-management' },
  { label: 'Business Profile', to: '/client/business-profile' },
  { label: 'Add New Business', to: '/client/add-business' },
  { label: 'User Profile', to: '/client/user-profile' },
  { label: 'Subscriptions & Billing', to: '/client/subscriptions-billing' },
  { label: 'Logout', to: '/login', tone: 'danger' },
]
