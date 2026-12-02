import { ChevronDown, Store } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { DataTable, type TableColumn } from '../../components/table/DataTable'
import { StatusBanner } from '../../components/ui/StatusBanner'
import {
  CITY_STATE_OPTIONS,
  COUNTRY_OPTIONS,
  CURRENCY_OPTIONS,
  INDUSTRY_OPTIONS,
  ORGANIZATION_TYPE_OPTIONS,
} from '../../data/businessOptions'
import type {
  BusinessEntityRecord,
  NewBusinessFormValues,
} from '../../types/business'
import { isValidEmail } from '../../utils/validation'

interface AddNewBusinessPageProps {
  initialBusinesses?: readonly BusinessEntityRecord[]
}

interface NewBusinessFieldConfig {
  key: keyof NewBusinessFormValues
  label: string
  type: 'text' | 'email' | 'tel' | 'select'
  options?: readonly string[]
}

const BUSINESS_FORM_FIELDS: readonly NewBusinessFieldConfig[] = [
  { key: 'businessName', label: 'Business / Person Name', type: 'text' },
  {
    key: 'organizationType',
    label: 'Organization Type',
    type: 'select',
    options: ORGANIZATION_TYPE_OPTIONS,
  },
  { key: 'shortName', label: 'Business / Short Name', type: 'text' },
  { key: 'documentInbox', label: 'Document Inbox', type: 'email' },
  {
    key: 'businessType',
    label: 'Business Type',
    type: 'select',
    options: INDUSTRY_OPTIONS,
  },
  { key: 'contactNumber', label: 'Contact Number', type: 'tel' },
  {
    key: 'country',
    label: 'Country Name',
    type: 'select',
    options: COUNTRY_OPTIONS,
  },
  {
    key: 'baseCurrency',
    label: 'Base Currency',
    type: 'select',
    options: CURRENCY_OPTIONS,
  },
  {
    key: 'cityState',
    label: 'City / State',
    type: 'select',
    options: CITY_STATE_OPTIONS,
  },
]

const EMPTY_FORM_VALUES: NewBusinessFormValues = {
  businessName: '',
  organizationType: '',
  shortName: '',
  documentInbox: '',
  businessType: '',
  contactNumber: '',
  country: '',
  baseCurrency: '',
  cityState: '',
}

const DEFAULT_BUSINESS_ROWS: readonly BusinessEntityRecord[] = Array.from(
  { length: 4 },
  (_, index) => ({
    id: String(12 + index),
    businessName: 'Inaam Space Research',
    shortName: 'ISPAR',
    documentInbox: 'inbox@ispar.example.com',
    industry: 'Fintech',
    contactNumber: '021-2555689',
    country: 'Pakistan',
    cityState: 'Sindh',
    baseCurrency: 'PKR',
  }),
)

function ExcelSheetBadge({ title }: { title: string }) {
  return (
    <span
      title={title}
      aria-label={title}
      className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#1D6F42] text-[11px] font-bold text-white shadow-xs"
    >
      X
    </span>
  )
}

/**
 * Add New Business Profile page with 2-column creation form and businesses directory table.
 */
export function AddNewBusinessPage({
  initialBusinesses = DEFAULT_BUSINESS_ROWS,
}: AddNewBusinessPageProps) {
  const [formValues, setFormValues] =
    useState<NewBusinessFormValues>(EMPTY_FORM_VALUES)
  const [businesses, setBusinesses] = useState<BusinessEntityRecord[]>(() => [
    ...initialBusinesses,
  ])
  const [formError, setFormError] = useState<string | null>(null)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const columns: readonly TableColumn<BusinessEntityRecord>[] = useMemo(
    () => [
      { key: 'id', header: 'Id', render: (row) => row.id },
      {
        key: 'businessName',
        header: 'Business Name',
        render: (row) => row.businessName,
      },
      {
        key: 'shortName',
        header: 'Short Name',
        render: (row) => row.shortName,
      },
      {
        key: 'documentInbox',
        header: 'Document Inbox',
        align: 'center',
        render: (row) => <ExcelSheetBadge title={row.documentInbox} />,
      },
      { key: 'industry', header: 'Industry', render: (row) => row.industry },
      {
        key: 'contactNumber',
        header: 'Role Status',
        render: (row) => row.contactNumber,
      },
      { key: 'country', header: 'Country', render: (row) => row.country },
      {
        key: 'cityState',
        header: 'City / State',
        render: (row) => row.cityState,
      },
      {
        key: 'baseCurrency',
        header: 'Base Currency',
        render: (row) => row.baseCurrency,
      },
    ],
    [],
  )

  const handleFieldChange = (
    key: keyof NewBusinessFormValues,
    value: string,
  ) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
    if (formError) setFormError(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!formValues.businessName.trim()) {
      setFormError('Please enter Business / Person Name.')
      return
    }
    if (
      formValues.documentInbox.trim() &&
      !isValidEmail(formValues.documentInbox)
    ) {
      setFormError('Please enter a valid Document Inbox email.')
      return
    }

    const nextId = String(16 + businesses.length)
    const created: BusinessEntityRecord = {
      id: nextId,
      businessName: formValues.businessName.trim(),
      shortName: formValues.shortName.trim() || '—',
      documentInbox: formValues.documentInbox.trim() || 'Not configured',
      industry: formValues.businessType || 'Other',
      contactNumber: formValues.contactNumber.trim() || '—',
      country: formValues.country || '—',
      cityState: formValues.cityState || '—',
      baseCurrency: formValues.baseCurrency || 'GBP',
    }

    setBusinesses((prev) => [created, ...prev])
    setFormValues(EMPTY_FORM_VALUES)
    setFormError(null)
    setStatusNotice(`Added business profile "${created.businessName}".`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
          <Store className="h-7 w-7" strokeWidth={1.9} />
        </span>
        <div className="leading-tight">
          <h1 className="text-lg font-medium text-heading">
            Add New Business Profile
          </h1>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            Manage access and user roles of full members.
          </p>
        </div>
      </div>

      {statusNotice && (
        <StatusBanner
          message={statusNotice}
          onDismiss={() => setStatusNotice(null)}
        />
      )}

      <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {BUSINESS_FORM_FIELDS.map((field) => {
              const value = formValues[field.key]
              if (field.type === 'select') {
                return (
                  <div key={field.key} className="relative">
                    <label htmlFor={`nb-${field.key}`} className="sr-only">
                      {field.label}
                    </label>
                    <select
                      id={`nb-${field.key}`}
                      value={value}
                      onChange={(e) =>
                        handleFieldChange(field.key, e.target.value)
                      }
                      className={`h-10 w-full appearance-none rounded-md border border-slate-200 bg-white pr-9 pl-3.5 text-xs outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20 ${
                        value ? 'text-slate-800' : 'text-slate-600'
                      }`}
                    >
                      <option value="">{field.label}</option>
                      {(field.options ?? []).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                      aria-hidden="true"
                    />
                  </div>
                )
              }

              return (
                <div key={field.key}>
                  <label htmlFor={`nb-${field.key}`} className="sr-only">
                    {field.label}
                  </label>
                  <input
                    id={`nb-${field.key}`}
                    type={field.type}
                    value={value}
                    onChange={(e) =>
                      handleFieldChange(field.key, e.target.value)
                    }
                    placeholder={field.label}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20"
                  />
                </div>
              )
            })}

            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded-md bg-accent text-xs font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Save
            </button>
          </div>

          {formError && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-red-600">
              {formError}
            </p>
          )}
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-5">
        <DataTable
          columns={columns}
          data={businesses}
          getRowKey={(row) => row.id}
          page={1}
          pageSize={businesses.length || 4}
          onPageChange={() => {}}
          onPageSizeChange={() => {}}
          minWidthClass="min-w-[820px]"
          showPagination={false}
        />
      </section>
    </div>
  )
}
