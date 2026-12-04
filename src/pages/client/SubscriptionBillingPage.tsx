import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable, type TableColumn } from '../../components/table/DataTable'
import { StatusBanner } from '../../components/ui/StatusBanner'
import type {
  BillingHistoryRecord,
  BusinessUserRecord,
  SubscriptionTab,
} from '../../types/business'

interface SubscriptionSectionData {
  heading: string
  rows: readonly { label: string; value: string }[]
}

const SUBSCRIPTION_TABS: readonly {
  key: SubscriptionTab
  label: string
}[] = [
  { key: 'subscription-details', label: 'Subscription Details' },
  { key: 'billing-history', label: 'Billing History' },
  { key: 'users', label: 'Users' },
  { key: 'renewal', label: 'Renewal' },
]

const SUBSCRIPTION_SECTIONS: readonly SubscriptionSectionData[] = [
  {
    heading: 'ACCOUNT SUBSCRIPTION',
    rows: [
      { label: 'Subscription Status', value: 'Active' },
      { label: 'Current Plan', value: 'Premium' },
    ],
  },
  {
    heading: 'LAST INVOICE DETAILS',
    rows: [
      { label: 'Invoice Number', value: '20747' },
      { label: 'Invoice Date', value: '2-Jul-2026' },
      { label: 'Billed Amount', value: 'GBP 189.00' },
    ],
  },
  {
    heading: 'CREDITS',
    rows: [
      { label: 'Credits Purchases', value: '1,800' },
      { label: 'Credits Adjustments', value: '0' },
    ],
  },
]

const INITIAL_BILLING_HISTORY: readonly BillingHistoryRecord[] = [
  {
    invoiceNumber: '20747',
    invoiceDate: '2-Jul-2026',
    plan: 'Premium',
    amount: 'GBP 189.00',
    status: 'Paid',
  },
]

const INITIAL_SUBSCRIPTION_USERS: readonly BusinessUserRecord[] = [
  {
    id: 'sub-user-1',
    name: 'Zeeshan Ahmed',
    email: 'zeeshanahmed@gmail.com',
    access: 'Supervisor',
    roleStatus: 'Active',
    lastLoginDate: '2026-11-24',
  },
]

const BILLING_COLUMNS: readonly TableColumn<BillingHistoryRecord>[] = [
  {
    key: 'invoiceNumber',
    header: 'Invoice Number',
    render: (row) => row.invoiceNumber,
  },
  {
    key: 'invoiceDate',
    header: 'Invoice Date',
    render: (row) => row.invoiceDate,
  },
  { key: 'plan', header: 'Plan', render: (row) => row.plan },
  { key: 'amount', header: 'Billed Amount', render: (row) => row.amount },
  {
    key: 'status',
    header: 'Status',
    align: 'center',
    render: (row) => (
      <span
        className={`inline-flex items-center justify-center rounded px-3 py-1 text-[11px] font-medium ${
          row.status === 'Paid'
            ? 'bg-[#B7F0CC] text-[#115E38]'
            : 'bg-amber-100 text-amber-800'
        }`}
      >
        {row.status}
      </span>
    ),
  },
]

const USER_COLUMNS: readonly TableColumn<BusinessUserRecord>[] = [
  { key: 'name', header: 'Name', render: (row) => row.name },
  { key: 'email', header: 'Email', render: (row) => row.email },
  { key: 'access', header: 'Access', render: (row) => row.access },
  {
    key: 'roleStatus',
    header: 'Role Status',
    align: 'center',
    render: (row) => (
      <span
        className={`inline-flex items-center justify-center rounded px-4 py-1 text-[11px] font-medium ${
          row.roleStatus === 'Active'
            ? 'bg-[#B7F0CC] text-[#115E38]'
            : 'bg-slate-200 text-slate-600'
        }`}
      >
        {row.roleStatus}
      </span>
    ),
  },
  {
    key: 'lastLoginDate',
    header: 'Last Login Date',
    align: 'center',
    render: (row) => row.lastLoginDate,
  },
]

type BillingCurrency = 'GBP' | 'USD'

interface RenewalPlan {
  id: 'starter' | 'standard' | 'pro' | 'premium'
  number: string
  name: string
  gbpOriginal: string
  gbpPrice: string
  usdOriginal: string
  usdPrice: string
  creditsTitle: string
  creditsDetail: string
}

const RENEWAL_PLANS: readonly RenewalPlan[] = [
  {
    id: 'starter',
    number: '01',
    name: 'Starter',
    gbpOriginal: '8',
    gbpPrice: '5.90',
    usdOriginal: '10',
    usdPrice: '7.50',
    creditsTitle: '45 DOCUMENT CREDITS',
    creditsDetail: '(45 Invoices/Receipts OR 15 Pages of Bank Statement)',
  },
  {
    id: 'standard',
    number: '02',
    name: 'Standard',
    gbpOriginal: '20',
    gbpPrice: '17.5',
    usdOriginal: '25',
    usdPrice: '22.00',
    creditsTitle: '150 DOCUMENT CREDITS',
    creditsDetail: '(150 Invoices/Receipts OR 50 Pages of Bank Statement)',
  },
  {
    id: 'pro',
    number: '03',
    name: 'Pro',
    gbpOriginal: '65',
    gbpPrice: '50',
    usdOriginal: '82',
    usdPrice: '64.00',
    creditsTitle: '510 DOCUMENT CREDITS',
    creditsDetail: '(510 Invoices/Receipts OR 170 Pages of Bank Statement)',
  },
  {
    id: 'premium',
    number: '04',
    name: 'Premium',
    gbpOriginal: '190',
    gbpPrice: '160',
    usdOriginal: '240',
    usdPrice: '205.00',
    creditsTitle: '1800 DOCUMENT CREDITS',
    creditsDetail: '(1800 Invoices/Receipts OR 600 Pages of Bank Statement)',
  },
]

const PLAN_OPTIONS = ['Starter', 'Standard', 'Pro', 'Premium'] as const

const HEADER_BTN_CLASS =
  'inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover'

/**
 * Client Subscription & Billing page matching the 4-tab layout and account summary sections.
 */
export function SubscriptionBillingPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<SubscriptionTab>(
    'subscription-details',
  )
  const [currentPlan, setCurrentPlan] = useState<string>('Premium')
  const [currency, setCurrency] = useState<BillingCurrency>('GBP')
  const [selectedPlanId, setSelectedPlanId] =
    useState<RenewalPlan['id']>('standard')
  const [isEditingPlan, setIsEditingPlan] = useState(false)
  const [billingPage, setBillingPage] = useState(1)
  const [billingPageSize, setBillingPageSize] = useState(5)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current">
              <path d="M5 3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7.2a5.5 5.5 0 0 1 8.8-5.94V5a2 2 0 0 0-2-2H5Zm2.5 9V9h2v3h-2Zm3.5 0V6.5h2V12h-2Zm3.5 0V8h2v4h-2Z" />
              <path d="M17.5 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm.45 6.8v.7h-.9v-.7c-.72-.1-1.3-.53-1.38-1.2h.96c.08.3.37.48.87.48.54 0 .82-.2.82-.5 0-.28-.2-.42-.94-.58-.95-.2-1.57-.5-1.57-1.32 0-.67.53-1.15 1.24-1.26V14.7h.9v.72c.68.12 1.18.54 1.26 1.17h-.94c-.08-.28-.32-.44-.77-.44-.47 0-.73.17-.73.44 0 .27.23.39.96.55.97.2 1.54.52 1.54 1.36 0 .7-.52 1.18-1.27 1.3Z" />
            </svg>
          </span>
          <div className="leading-tight">
            <h1 className="text-lg font-medium text-heading">
              Subscription &amp; Billing
            </h1>
            <p className="mt-0.5 text-[11.5px] text-slate-500">
              Manage Your subscription &amp; billing details here.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <button
            type="button"
            onClick={() => {
              setActiveTab('subscription-details')
              setIsEditingPlan((prev) => !prev)
            }}
            className={HEADER_BTN_CLASS}
          >
            {isEditingPlan ? 'Done Editing' : 'Edit Fields'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/client/user-profile')}
            className={HEADER_BTN_CLASS}
          >
            Change Password
          </button>

          <button
            type="button"
            onClick={() => navigate('/client/user-profile')}
            className={HEADER_BTN_CLASS}
          >
            Delete Account
          </button>
        </div>
      </div>

      {statusNotice && (
        <StatusBanner
          message={statusNotice}
          onDismiss={() => setStatusNotice(null)}
        />
      )}

      <div>
        <div
          role="tablist"
          aria-label="Subscription and billing sections"
          className="flex flex-wrap items-center gap-1.5 pl-0.5"
        >
          {SUBSCRIPTION_TABS.map((tab) => {
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`cursor-pointer rounded-t-lg border px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-accent bg-accent text-white'
                    : 'border-slate-200/80 bg-white text-slate-600 hover:border-accent/40 hover:text-accent'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <section className="rounded-2xl rounded-tl-none border border-slate-200/70 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
          {activeTab === 'subscription-details' && (
            <div className="space-y-4">
              {SUBSCRIPTION_SECTIONS.map((section) => (
                <div key={section.heading}>
                  <h2 className="border-b border-slate-100 pb-2 text-[11px] font-semibold tracking-wide text-heading uppercase">
                    {section.heading}
                  </h2>

                  <dl className="w-full max-w-[300px] divide-y divide-slate-100">
                    {section.rows.map((row) => {
                      const isPlanRow = row.label === 'Current Plan'
                      const displayValue = isPlanRow ? currentPlan : row.value

                      return (
                        <div
                          key={row.label}
                          className="grid grid-cols-[140px_1fr] items-center gap-3 py-2.5 text-xs"
                        >
                          <dt className="text-slate-500">{row.label}</dt>
                          <dd className="font-semibold text-heading">
                            {isPlanRow && isEditingPlan ? (
                              <select
                                aria-label="Current Plan"
                                value={currentPlan}
                                onChange={(e) => {
                                  setCurrentPlan(e.target.value)
                                  setIsEditingPlan(false)
                                  setStatusNotice(
                                    `Updated subscription plan to ${e.target.value}.`,
                                  )
                                }}
                                className="h-7 rounded border border-slate-200 bg-white px-2 text-xs font-semibold text-heading outline-none focus:border-accent"
                              >
                                {PLAN_OPTIONS.map((plan) => (
                                  <option key={plan} value={plan}>
                                    {plan}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              displayValue
                            )}
                          </dd>
                        </div>
                      )
                    })}
                  </dl>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'billing-history' && (
            <DataTable
              columns={BILLING_COLUMNS}
              data={INITIAL_BILLING_HISTORY}
              getRowKey={(row) => row.invoiceNumber}
              page={billingPage}
              pageSize={billingPageSize}
              onPageChange={setBillingPage}
              onPageSizeChange={(next) => {
                setBillingPageSize(next)
                setBillingPage(1)
              }}
              minWidthClass="min-w-[600px]"
            />
          )}

          {activeTab === 'users' && (
            <DataTable
              columns={USER_COLUMNS}
              data={INITIAL_SUBSCRIPTION_USERS}
              getRowKey={(row) => row.id}
              page={1}
              pageSize={5}
              onPageChange={() => {}}
              onPageSizeChange={() => {}}
              minWidthClass="min-w-[640px]"
              showPagination={false}
            />
          )}

          {activeTab === 'renewal' && (
            <div className="space-y-5">
              <div className="flex justify-center">
                <div
                  role="group"
                  aria-label="Billing currency"
                  className="inline-flex items-center rounded-lg bg-slate-100 p-1"
                >
                  {(['GBP', 'USD'] as const).map((code) => {
                    const isSelected = currency === code
                    const label = code === 'GBP' ? '£GBP' : '$USD'
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setCurrency(code)}
                        className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'bg-accent text-white shadow-xs'
                            : 'text-slate-600 hover:text-accent'
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {RENEWAL_PLANS.map((plan) => {
                  const isHighlighted = selectedPlanId === plan.id
                  const symbol = currency === 'GBP' ? '£' : '$'
                  const originalPrice =
                    currency === 'GBP' ? plan.gbpOriginal : plan.usdOriginal
                  const price =
                    currency === 'GBP' ? plan.gbpPrice : plan.usdPrice

                  return (
                    <article
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`flex cursor-pointer flex-col rounded-xl p-5 transition ${
                        isHighlighted
                          ? 'border-2 border-[#27AEE8] bg-white shadow-sm'
                          : 'border border-slate-100 bg-[#F8FAFC] hover:border-slate-200'
                      }`}
                    >
                      <span className="text-xs font-medium text-slate-500">
                        {plan.number}
                      </span>
                      <h2 className="mt-1 text-xl font-medium text-heading">
                        {plan.name}
                      </h2>

                      <div className="mt-3">
                        <span className="inline-flex items-baseline text-xs font-semibold text-heading line-through">
                          <span className="text-[10px]">{symbol}</span>
                          {originalPrice}
                        </span>

                        <div className="mt-0.5 flex items-baseline gap-1.5">
                          <div className="flex items-start font-bold text-heading">
                            <span className="mt-1 text-lg leading-none">
                              {symbol}
                            </span>
                            <span className="text-3xl leading-none tracking-tight">
                              {price}
                            </span>
                          </div>
                          <div className="text-[10px] leading-tight text-slate-500">
                            <span className="block">/month</span>
                            <span className="block">+ VAT</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex-1">
                        <p className="text-xs font-semibold tracking-wide text-heading uppercase">
                          {plan.creditsTitle}
                        </p>

                        <div className="mt-2.5 flex items-start gap-2 text-[11px] leading-snug text-slate-600">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 fill-accent text-white"
                            aria-hidden="true"
                          />
                          <span>{plan.creditsDetail}</span>
                        </div>

                        <div className="mt-4 space-y-1.5 text-[11px] font-medium text-slate-600">
                          <p>10% OFF for six months</p>
                          <p>30 FREE Trial Credits</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedPlanId(plan.id)
                          setCurrentPlan(plan.name)
                          setStatusNotice(
                            `Subscribed to ${plan.name} plan (${symbol}${price}/month + VAT).`,
                          )
                        }}
                        className="mt-6 h-9 w-full cursor-pointer rounded-md bg-accent text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        Subscribe Now
                      </button>
                    </article>
                  )
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
