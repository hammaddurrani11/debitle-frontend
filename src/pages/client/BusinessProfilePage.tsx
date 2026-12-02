import { ChevronDown, Store, Trash2 } from 'lucide-react'
import { useCallback, useMemo, useRef, useState, type FormEvent } from 'react'
import { DirectoryEntryModal } from '../../components/directory/DirectoryEntryModal'
import type { DirectoryFieldConfig } from '../../components/directory/DirectoryTableView'
import { DataTable, type TableColumn } from '../../components/table/DataTable'
import { StatusBanner } from '../../components/ui/StatusBanner'
import {
  COUNTRY_OPTIONS,
  CURRENCY_OPTIONS,
  INDUSTRY_OPTIONS,
} from '../../data/businessOptions'
import type {
  BusinessDetailsFormValues,
  BusinessProfileTab,
  BusinessUserRecord,
  DuplicateHandlingAction,
  ExtractionSettingKey,
  ForwardingInboxRecord,
  KeyDatePeriod,
  KeyDateRecord,
  KeyDateStatus,
} from '../../types/business'
import { isValidEmail } from '../../utils/validation'

interface SelectOrTextFieldConfig {
  key: Exclude<keyof BusinessDetailsFormValues, 'address'>
  label: string
  placeholder: string
  type: 'text' | 'email' | 'tel' | 'url' | 'select'
  options?: readonly string[]
}

const BUSINESS_TABS: readonly { key: BusinessProfileTab; label: string }[] = [
  { key: 'business-details', label: 'Business Details' },
  { key: 'key-dates', label: 'Key Dates' },
  { key: 'users', label: 'Users' },
]

const BUSINESS_DETAIL_FIELDS: readonly SelectOrTextFieldConfig[] = [
  {
    key: 'businessName',
    label: 'Business Name',
    placeholder: 'Business Name....',
    type: 'text',
  },
  {
    key: 'businessShortName',
    label: 'Business Short Name',
    placeholder: 'Business Short Name....',
    type: 'text',
  },
  {
    key: 'industry',
    label: 'Industry',
    placeholder: 'Industry',
    type: 'select',
    options: INDUSTRY_OPTIONS,
  },
  {
    key: 'documentInbox',
    label: 'Document Inbox',
    placeholder: 'Document Inbox',
    type: 'email',
  },
  {
    key: 'businessType',
    label: 'Business Type',
    placeholder: 'Business Type',
    type: 'select',
    options: [
      'Limited Company',
      'Sole Trader',
      'Partnership',
      'LLP',
      'Non-Profit',
    ],
  },
  {
    key: 'registrationNumber',
    label: 'Registration Number',
    placeholder: 'Registration Number',
    type: 'text',
  },
  {
    key: 'country',
    label: 'Country',
    placeholder: 'Country',
    type: 'select',
    options: COUNTRY_OPTIONS,
  },
  {
    key: 'baseCurrency',
    label: 'Base Currency',
    placeholder: 'Base Currency',
    type: 'select',
    options: CURRENCY_OPTIONS,
  },
  {
    key: 'reportingCurrency',
    label: 'Reporting Currency',
    placeholder: 'Reporting Currency',
    type: 'select',
    options: CURRENCY_OPTIONS,
  },
  {
    key: 'postalCode',
    label: 'Postal Code',
    placeholder: 'Postal Code',
    type: 'text',
  },
  {
    key: 'contactNumber',
    label: 'Contact Number',
    placeholder: 'Contact Number',
    type: 'tel',
  },
  {
    key: 'website',
    label: 'Website',
    placeholder: 'Website',
    type: 'url',
  },
]

const EXTRACTION_SETTINGS: readonly {
  key: ExtractionSettingKey
  label: string
}[] = [
  { key: 'duplicateFiles', label: 'Duplicate Files' },
  { key: 'duplicateData', label: 'Duplicate Data' },
  {
    key: 'supplierStatementToInvoices',
    label: 'Supplier Statement to Invoices',
  },
]

const INITIAL_DETAILS: BusinessDetailsFormValues = {
  businessName: '',
  businessShortName: '',
  industry: '',
  documentInbox: '',
  businessType: '',
  registrationNumber: '',
  country: '',
  baseCurrency: '',
  reportingCurrency: '',
  postalCode: '',
  contactNumber: '',
  website: '',
  address: '',
}

const KEY_DATE_PERIODS: readonly KeyDatePeriod[] = [
  'Annually',
  'Quarterly',
  'Monthly',
  'Half-Yearly',
]

const KEY_DATE_STATUS_ORDER: readonly KeyDateStatus[] = [
  'Completed',
  'Pending',
  'Overdue',
]

const INITIAL_KEY_DATES: readonly KeyDateRecord[] = Array.from(
  { length: 8 },
  (_, index) => ({
    id: `kd-${index + 1}`,
    requirement: 'Annual Accounts',
    dueDate: '',
    reportingPeriod: 'Annually',
    overdueFlag: '-',
    status: 'Completed',
  }),
)

const INITIAL_BUSINESS_USERS: readonly BusinessUserRecord[] = Array.from(
  { length: 4 },
  (_, index) => ({
    id: `user-${index + 1}`,
    name: 'Zeeshan Ahmed',
    email: 'zeeshanahmed@gmail.com',
    access: 'Supervisor',
    roleStatus: 'Active',
    lastLoginDate: '2026-11-24',
  }),
)

const FIELD_INPUT_CLASS =
  'h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20'

const ADD_INBOX_FIELDS: readonly DirectoryFieldConfig[] = [
  { key: 'shortName', label: 'Short Name', placeholder: 'Short Name' },
  { key: 'email', label: 'Email', type: 'email', placeholder: 'Email' },
]

const EMPTY_INBOX_VALUES: Record<string, string> = {
  shortName: '',
  email: '',
}

/**
 * Client Business Profile screen with details form, forwarding inboxes, and extraction preferences.
 */
export function BusinessProfilePage() {
  const firstInputRef = useRef<HTMLInputElement>(null)
  const [activeTab, setActiveTab] =
    useState<BusinessProfileTab>('business-details')
  const [details, setDetails] =
    useState<BusinessDetailsFormValues>(INITIAL_DETAILS)
  const [keyDates, setKeyDates] = useState<KeyDateRecord[]>(() => [
    ...INITIAL_KEY_DATES,
  ])
  const [inboxes, setInboxes] = useState<ForwardingInboxRecord[]>([])
  const [showAddInbox, setShowAddInbox] = useState(false)
  const [inboxValues, setInboxValues] =
    useState<Record<string, string>>(EMPTY_INBOX_VALUES)
  const [inboxError, setInboxError] = useState<string | null>(null)
  const [users, setUsers] = useState<BusinessUserRecord[]>(() => [
    ...INITIAL_BUSINESS_USERS,
  ])
  const [extractionActions, setExtractionActions] = useState<
    Record<ExtractionSettingKey, DuplicateHandlingAction>
  >({
    duplicateFiles: 'flag',
    duplicateData: 'flag',
    supplierStatementToInvoices: 'flag',
  })
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const handleDetailsSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!details.businessName.trim()) {
      setStatusNotice('Please enter a Business Name before saving.')
      firstInputRef.current?.focus()
      return
    }
    setStatusNotice(`Saved business profile for "${details.businessName.trim()}".`)
  }

  const handleUpdateKeyDate = useCallback(
    <K extends keyof KeyDateRecord>(
      id: string,
      field: K,
      value: KeyDateRecord[K],
    ) => {
      setKeyDates((prev) =>
        prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
      )
    },
    [],
  )

  const handleToggleUserStatus = useCallback((id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              roleStatus: user.roleStatus === 'Active' ? 'Inactive' : 'Active',
            }
          : user,
      ),
    )
  }, [])

  const userColumns: readonly TableColumn<BusinessUserRecord>[] = useMemo(
    () => [
      { key: 'name', header: 'Name', render: (row) => row.name },
      { key: 'email', header: 'Email', render: (row) => row.email },
      { key: 'access', header: 'Access', render: (row) => row.access },
      {
        key: 'roleStatus',
        header: 'Role Status',
        align: 'center',
        render: (row) => (
          <button
            type="button"
            onClick={() => handleToggleUserStatus(row.id)}
            className={`inline-flex cursor-pointer items-center justify-center rounded px-4 py-1 text-[11px] font-medium transition hover:opacity-90 ${
              row.roleStatus === 'Active'
                ? 'bg-[#B7F0CC] text-[#115E38]'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {row.roleStatus}
          </button>
        ),
      },
      {
        key: 'lastLoginDate',
        header: 'Last Login Date',
        align: 'center',
        render: (row) => row.lastLoginDate,
      },
    ],
    [handleToggleUserStatus],
  )

  const handleCycleKeyDateStatus = useCallback((id: string) => {
    setKeyDates((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row
        const nextIndex =
          (KEY_DATE_STATUS_ORDER.indexOf(row.status) + 1) %
          KEY_DATE_STATUS_ORDER.length
        return { ...row, status: KEY_DATE_STATUS_ORDER[nextIndex] }
      }),
    )
  }, [])

  const keyDateColumns: readonly TableColumn<KeyDateRecord>[] = useMemo(
    () => [
      {
        key: 'requirement',
        header: 'Requirements',
        render: (row) => (
          <span className="text-xs text-slate-700">{row.requirement}</span>
        ),
      },
      {
        key: 'dueDate',
        header: 'Due Date',
        render: (row) => (
          <input
            type="text"
            value={row.dueDate}
            onChange={(e) =>
              handleUpdateKeyDate(row.id, 'dueDate', e.target.value)
            }
            placeholder="dd-mm-yyy"
            aria-label={`Due date for ${row.requirement}`}
            className="w-[92px] bg-transparent text-xs text-slate-700 placeholder:text-slate-500 outline-none focus:text-accent"
          />
        ),
      },
      {
        key: 'reportingPeriod',
        header: 'Reporting Period',
        render: (row) => (
          <div className="relative w-full min-w-[165px] max-w-[230px]">
            <select
              value={row.reportingPeriod}
              aria-label={`Reporting period for ${row.requirement}`}
              onChange={(e) =>
                handleUpdateKeyDate(
                  row.id,
                  'reportingPeriod',
                  e.target.value as KeyDatePeriod,
                )
              }
              className="h-8 w-full appearance-none rounded-md border border-slate-200 bg-white pr-8 pl-3 text-xs text-slate-700 outline-none transition focus:border-[#22CBE6]"
            >
              {KEY_DATE_PERIODS.map((period) => (
                <option key={period} value={period}>
                  {period}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>
        ),
      },
      {
        key: 'overdueFlag',
        header: 'Overdue Flag',
        align: 'center',
        render: (row) => (
          <span className="inline-flex min-w-[34px] items-center justify-center rounded bg-slate-200/70 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            {row.overdueFlag}
          </span>
        ),
      },
      {
        key: 'status',
        header: 'Status',
        align: 'center',
        render: (row) => {
          const badgeClass =
            row.status === 'Completed'
              ? 'bg-[#B7F0CC] text-[#115E38]'
              : row.status === 'Pending'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-red-100 text-red-700'
          return (
            <button
              type="button"
              onClick={() => handleCycleKeyDateStatus(row.id)}
              className={`inline-flex cursor-pointer items-center justify-center rounded px-3 py-1 text-[11px] font-medium transition hover:opacity-90 ${badgeClass}`}
            >
              {row.status}
            </button>
          )
        },
      },
    ],
    [handleCycleKeyDateStatus, handleUpdateKeyDate],
  )

  const handleAddInboxSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const shortName = (inboxValues.shortName ?? '').trim()
    const email = (inboxValues.email ?? '').trim()

    if (!shortName) {
      setInboxError('Please enter a short name.')
      return
    }
    if (!isValidEmail(email)) {
      setInboxError('Please enter a valid inbox email.')
      return
    }
    const created: ForwardingInboxRecord = {
      id: `inbox-${Date.now()}`,
      shortName,
      email,
    }
    setInboxes((prev) => [...prev, created])
    setInboxValues(EMPTY_INBOX_VALUES)
    setInboxError(null)
    setShowAddInbox(false)
    setStatusNotice(`Added forwarding inbox "${created.shortName}".`)
  }

  const handleExtractionChange = (
    key: ExtractionSettingKey,
    action: DuplicateHandlingAction,
  ) => {
    setExtractionActions((prev) => ({ ...prev, [key]: action }))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <Store className="h-7 w-7" strokeWidth={1.9} />
          </span>
          <div className="leading-tight">
            <h1 className="text-lg font-medium text-heading">
              Business Profile
            </h1>
            <p className="mt-0.5 text-[11.5px] text-slate-500">
              Manage access and user roles of full members.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('business-details')
            requestAnimationFrame(() => firstInputRef.current?.focus())
          }}
          className="inline-flex h-8 w-fit cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Edit Fields
        </button>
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
          aria-label="Business profile sections"
          className="flex flex-wrap items-center gap-1.5 pl-0.5"
        >
          {BUSINESS_TABS.map((tab) => {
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
          {activeTab === 'business-details' && (
            <form onSubmit={handleDetailsSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {BUSINESS_DETAIL_FIELDS.map((field, index) => {
                  const value = details[field.key]
                  if (field.type === 'select') {
                    return (
                      <div key={field.key} className="relative">
                        <label htmlFor={`bp-${field.key}`} className="sr-only">
                          {field.label}
                        </label>
                        <select
                          id={`bp-${field.key}`}
                          value={value}
                          onChange={(e) =>
                            setDetails((prev) => ({
                              ...prev,
                              [field.key]: e.target.value,
                            }))
                          }
                          className={`h-9 w-full appearance-none rounded-md border border-slate-200 bg-white pr-8 pl-3 text-xs outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20 ${
                            value ? 'text-slate-800' : 'text-slate-600'
                          }`}
                        >
                          <option value="">{field.placeholder}</option>
                          {(field.options ?? []).map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                          aria-hidden="true"
                        />
                      </div>
                    )
                  }

                  return (
                    <div key={field.key}>
                      <label htmlFor={`bp-${field.key}`} className="sr-only">
                        {field.label}
                      </label>
                      <input
                        ref={index === 0 ? firstInputRef : undefined}
                        id={`bp-${field.key}`}
                        type={field.type}
                        value={value}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        className={FIELD_INPUT_CLASS}
                      />
                    </div>
                  )
                })}
              </div>

              <div>
                <label htmlFor="bp-address" className="sr-only">
                  Address
                </label>
                <textarea
                  id="bp-address"
                  rows={4}
                  value={details.address}
                  onChange={(e) =>
                    setDetails((prev) => ({ ...prev, address: e.target.value }))
                  }
                  placeholder="Address"
                  className="w-full rounded-md border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20"
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="h-9 w-full cursor-pointer rounded-md bg-accent text-xs font-medium text-white transition-colors hover:bg-accent-hover md:w-[58%]"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {activeTab === 'key-dates' && (
            <DataTable
              columns={keyDateColumns}
              data={keyDates}
              getRowKey={(row) => row.id}
              page={1}
              pageSize={keyDates.length || 8}
              onPageChange={() => {}}
              onPageSizeChange={() => {}}
              minWidthClass="min-w-[680px]"
              showPagination={false}
            />
          )}

          {activeTab === 'users' && (
            <DataTable
              columns={userColumns}
              data={users}
              getRowKey={(row) => row.id}
              page={1}
              pageSize={users.length || 4}
              onPageChange={() => {}}
              onPageSizeChange={() => {}}
              minWidthClass="min-w-[640px]"
              showPagination={false}
            />
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[15px] font-medium text-heading">
            Auto Forwarding Inboxes
          </h2>
          <button
            type="button"
            onClick={() => {
              setShowAddInbox((prev) => !prev)
              setInboxError(null)
            }}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Add Inbox
          </button>
        </div>

        {showAddInbox && (
          <DirectoryEntryModal
            title="Add Inbox"
            fields={ADD_INBOX_FIELDS}
            fieldValues={inboxValues}
            showStatus={false}
            error={inboxError}
            onFieldChange={(key, value) => {
              setInboxValues((prev) => ({ ...prev, [key]: value }))
              if (inboxError) setInboxError(null)
            }}
            onClose={() => {
              setShowAddInbox(false)
              setInboxError(null)
            }}
            onSubmit={handleAddInboxSubmit}
          />
        )}

        <div className="mt-3 w-full max-w-[320px] overflow-hidden rounded-md border border-slate-200/80">
          <div className="grid grid-cols-[110px_1fr] bg-slate-100/90 px-3 py-2 text-[11px] font-medium text-heading">
            <span>Short Name</span>
            <span>Email</span>
          </div>
          {inboxes.length > 0 && (
            <ul className="divide-y divide-slate-100 bg-white text-xs text-slate-700">
              {inboxes.map((inbox) => (
                <li
                  key={inbox.id}
                  className="grid grid-cols-[110px_1fr_auto] items-center gap-2 px-3 py-2"
                >
                  <span className="truncate font-medium">
                    {inbox.shortName}
                  </span>
                  <span className="truncate text-slate-500">{inbox.email}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setInboxes((prev) =>
                        prev.filter((item) => item.id !== inbox.id),
                      )
                    }
                    aria-label={`Remove ${inbox.shortName}`}
                    className="cursor-pointer text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6">
          <h2 className="text-[15px] font-medium text-heading">
            Data Extraction Settings
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            What to do with duplicate documents identified on basis of
            following:
          </p>

          <div className="mt-3.5 space-y-2.5">
            {EXTRACTION_SETTINGS.map((setting) => {
              const selectedAction = extractionActions[setting.key]
              return (
                <div
                  key={setting.key}
                  className="w-full max-w-[235px] rounded-lg border border-slate-200/80 bg-slate-50/70 p-3"
                >
                  <p className="text-[11.5px] font-medium text-heading">
                    {setting.label}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={selectedAction === 'delete'}
                      onClick={() =>
                        handleExtractionChange(setting.key, 'delete')
                      }
                      className={`h-7 cursor-pointer rounded px-4 text-[11px] font-medium transition ${
                        selectedAction === 'delete'
                          ? 'bg-[#8AE8B2] text-[#0E5130] ring-2 ring-emerald-500/40'
                          : 'bg-[#B7F0CC] text-[#115E38] hover:bg-[#9FEBC0]'
                      }`}
                    >
                      Delete
                    </button>

                    <button
                      type="button"
                      aria-pressed={selectedAction === 'flag'}
                      onClick={() =>
                        handleExtractionChange(setting.key, 'flag')
                      }
                      className={`h-7 cursor-pointer rounded px-4 text-[11px] font-medium text-white transition ${
                        selectedAction === 'flag'
                          ? 'bg-accent ring-2 ring-accent/30'
                          : 'bg-accent/80 hover:bg-accent'
                      }`}
                    >
                      Flag
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
