import { FolderKanban, type LucideIcon } from 'lucide-react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ClientLayout } from './components/layout/ClientLayout'
import { ComingSoonView } from './components/ui/ComingSoonView'
import { ClientRegisterPage } from './pages/auth/ClientRegisterPage'
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage'
import { LoginPage } from './pages/auth/LoginPage'
import { AddNewBusinessPage } from './pages/client/AddNewBusinessPage'
import { BankStatementsPage } from './pages/client/BankStatementsPage'
import { BusinessProfilePage } from './pages/client/BusinessProfilePage'
import { ChartOfAccountsPage } from './pages/client/ChartOfAccountsPage'
import { ClientDashboardPage } from './pages/client/ClientDashboardPage'
import { ContactsPage } from './pages/client/ContactsPage'
import { IntegrationDataPage } from './pages/client/IntegrationDataPage'
import { OtherDocumentsPage } from './pages/client/OtherDocumentsPage'
import { PaymentMethodsPage } from './pages/client/PaymentMethodsPage'
import { PurchaseInvoicesPage } from './pages/client/PurchaseInvoicesPage'
import { RecycleBinPage } from './pages/client/RecycleBinPage'
import { SaleInvoicesPage } from './pages/client/SaleInvoicesPage'
import { SubscriptionBillingPage } from './pages/client/SubscriptionBillingPage'
import { UploadHistoryPage } from './pages/client/UploadHistoryPage'
import { UserProfilePage } from './pages/client/UserProfilePage'
import { VatGstRatesPage } from './pages/client/VatGstRatesPage'

const SETTINGS_SECTION_ROUTES: readonly {
  path: string
  title: string
  subtitle: string
  icon: LucideIcon
}[] = [
  {
    path: 'project-management',
    title: 'Project Management',
    subtitle: 'Manage your projects and workspace access.',
    icon: FolderKanban,
  },
]

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<ClientRegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/dashboard"
          element={<Navigate to="/client/dashboard" replace />}
        />

        <Route path="/client" element={<ClientLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<ClientDashboardPage />} />
          <Route path="sale-invoices" element={<SaleInvoicesPage />} />
          <Route path="purchase-invoices" element={<PurchaseInvoicesPage />} />
          <Route path="bank-statements" element={<BankStatementsPage />} />
          <Route path="other-documents" element={<OtherDocumentsPage />} />
          <Route path="upload-history" element={<UploadHistoryPage />} />
          <Route path="recycle-bin" element={<RecycleBinPage />} />
          <Route path="integration-data" element={<IntegrationDataPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="chart-of-accounts" element={<ChartOfAccountsPage />} />
          <Route path="payment-methods" element={<PaymentMethodsPage />} />
          <Route path="vat-gst-rates" element={<VatGstRatesPage />} />
          <Route path="business-profile" element={<BusinessProfilePage />} />
          <Route path="add-business" element={<AddNewBusinessPage />} />
          <Route path="user-profile" element={<UserProfilePage />} />
          <Route
            path="subscriptions-billing"
            element={<SubscriptionBillingPage />}
          />
          {SETTINGS_SECTION_ROUTES.map((section) => (
            <Route
              key={section.path}
              path={section.path}
              element={
                <ComingSoonView
                  title={section.title}
                  subtitle={section.subtitle}
                  icon={section.icon}
                />
              }
            />
          ))}
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
