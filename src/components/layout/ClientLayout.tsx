import {
  ArrowLeft,
  BadgePercent,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Contact,
  CreditCard,
  Database,
  FileSpreadsheet,
  FileText,
  History,
  Landmark,
  LayoutGrid,
  Menu,
  PieChart,
  Receipt,
  Trash2,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  CLIENT_COMPANIES,
  CLIENT_PROFILE,
  SETTINGS_MENU_ITEMS,
} from '../../data/clientDashboard'
import { DebitleLogo } from './DebitleLogo'
import { SettingsDropdown } from './SettingsDropdown'

interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

const CLIENT_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', to: '/client/dashboard', icon: LayoutGrid },
  { label: 'Sale Invoices', to: '/client/sale-invoices', icon: FileSpreadsheet },
  { label: 'Purchase Invoices', to: '/client/purchase-invoices', icon: Receipt },
  { label: 'Bank Statements', to: '/client/bank-statements', icon: Landmark },
  { label: 'Other Documents', to: '/client/other-documents', icon: FileText },
  { label: 'Upload History', to: '/client/upload-history', icon: History },
  { label: 'Recycle Bin', to: '/client/recycle-bin', icon: Trash2 },
  { label: 'Integration Data', to: '/client/integration-data', icon: Database },
  { label: 'Contacts', to: '/client/contacts', icon: Contact },
  {
    label: 'Chart of Accounts',
    to: '/client/chart-of-accounts',
    icon: PieChart,
  },
  { label: 'Payment Methods', to: '/client/payment-methods', icon: CreditCard },
  { label: 'VAT/GST Rates', to: '/client/vat-gst-rates', icon: BadgePercent },
]

/**
 * Shared layout shell for all Client portal screens with a collapsible icon-only sidebar.
 */
export function ClientLayout() {
  const location = useLocation()
  const [selectedCompany, setSelectedCompany] = useState(CLIENT_COMPANIES[0])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const activeNav =
    CLIENT_NAV_ITEMS.find((item) => location.pathname.startsWith(item.to)) ??
    SETTINGS_MENU_ITEMS.find(
      (item) =>
        item.tone !== 'danger' && location.pathname.startsWith(item.to),
    )
  const isSubPage = Boolean(
    activeNav && activeNav.to !== '/client/dashboard',
  )

  return (
    <div className="flex min-h-screen bg-[#F5F7FA] text-slate-800">
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-slate-100 bg-white transition-[width,transform] duration-200 md:relative md:inset-auto md:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } ${sidebarCollapsed ? 'w-[224px] md:w-[74px]' : 'w-[224px]'}`}
      >
        <button
          type="button"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden md:inline-flex absolute top-6 -right-3 z-20 h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-xs transition-colors hover:border-accent hover:text-accent"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>

        <div
          className={`flex items-center pt-5 pb-3 ${
            sidebarCollapsed
              ? 'justify-between px-5 md:justify-center md:px-2'
              : 'justify-between px-5'
          }`}
        >
          <div className="md:hidden">
            <DebitleLogo />
          </div>
          <div className="hidden md:block">
            <DebitleLogo collapsed={sidebarCollapsed} />
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`pt-1 pb-3 ${
            sidebarCollapsed ? 'px-3.5 md:px-2' : 'px-3.5'
          }`}
        >
          {sidebarCollapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(false)}
              title={`Company: ${selectedCompany}`}
              aria-label={`Company: ${selectedCompany}. Expand sidebar to switch`}
              className="hidden md:flex mx-auto h-9 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-accent hover:text-accent"
            >
              <Building2 className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}

          <div className={sidebarCollapsed ? 'md:hidden' : ''}>
            <label htmlFor="company-select" className="sr-only">
              Select company
            </label>
            <div className="relative">
              <select
                id="company-select"
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-3 text-xs font-medium text-slate-700 outline-none transition focus:border-accent"
              >
                {CLIENT_COMPANIES.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <nav
          aria-label="Client navigation"
          className={`flex-1 space-y-0.5 overflow-y-auto pb-4 ${
            sidebarCollapsed ? 'px-3 md:px-2' : 'px-3'
          }`}
        >
          {CLIENT_NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={sidebarCollapsed ? label : undefined}
              aria-label={label}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center rounded-lg text-[12.5px] font-medium transition-colors ${
                  sidebarCollapsed
                    ? 'gap-3 px-3.5 py-2.5 md:mx-auto md:h-10 md:w-10 md:justify-center md:gap-0 md:px-0 md:py-0'
                    : 'gap-3 px-3.5 py-2.5'
                } ${
                  isActive
                    ? 'bg-accent text-white shadow-xs'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-accent'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span className={sidebarCollapsed ? 'md:hidden' : ''}>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-2 px-4 pt-4 pb-2 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-accent md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {isSubPage && activeNav && (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/client/dashboard"
                  aria-label="Back to Dashboard"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-xs transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <div className="leading-tight">
                  <p className="text-[12.5px] font-medium text-heading">
                    Dashboard
                  </p>
                  <p className="text-[10.5px] text-slate-400">
                    Pages / {activeNav.label}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2.5 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-white shadow-xs sm:h-9 sm:w-9 sm:text-xs"
                aria-hidden="true"
              >
                {CLIENT_PROFILE.initials}
              </div>
              <div className="hidden leading-tight sm:block">
                <p className="text-[10.5px] text-slate-400">
                  {CLIENT_PROFILE.greeting}
                </p>
                <p className="text-[12.5px] font-medium text-slate-700">
                  {CLIENT_PROFILE.name}
                </p>
              </div>
            </div>

            <SettingsDropdown />
          </div>
        </header>

        <main className="flex-1 px-4 py-2.5 sm:px-6">
          <Outlet />
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-2 px-4 pt-2 pb-4 text-[11px] text-slate-500 sm:px-6">
          <a href="#terms" className="underline hover:text-accent">
            Term of Use
          </a>
          <p>Copyright © 2026 Debitle</p>
        </footer>
      </div>
    </div>
  )
}
