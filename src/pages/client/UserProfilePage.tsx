import { SquareUser } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DirectoryEntryModal } from '../../components/directory/DirectoryEntryModal'
import type { DirectoryFieldConfig } from '../../components/directory/DirectoryTableView'
import { StatusBanner } from '../../components/ui/StatusBanner'
import { isValidEmail } from '../../utils/validation'

interface UserProfileValues {
  name: string
  role: string
  email: string
}

const INITIAL_PROFILE: UserProfileValues = {
  name: 'Clara',
  role: 'Client',
  email: 'client@debitle.com',
}

const PASSWORD_MODAL_FIELDS: readonly DirectoryFieldConfig[] = [
  {
    key: 'currentPassword',
    label: 'Current Password',
    type: 'password',
    placeholder: 'Current Password',
  },
  {
    key: 'newPassword',
    label: 'New Password',
    type: 'password',
    placeholder: 'New Password',
  },
  {
    key: 'confirmPassword',
    label: 'Confirm Password',
    type: 'password',
    placeholder: 'Confirm Password',
  },
]

const EMPTY_PASSWORD_VALUES: Record<string, string> = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

const HEADER_BTN_CLASS =
  'inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover'

/**
 * Client User Profile page matching the two-column profile card and top action bar.
 */
export function UserProfilePage() {
  const navigate = useNavigate()
  const nameInputRef = useRef<HTMLInputElement>(null)

  const [savedProfile, setSavedProfile] =
    useState<UserProfileValues>(INITIAL_PROFILE)
  const [draft, setDraft] = useState<UserProfileValues>(INITIAL_PROFILE)
  const [isEditing, setIsEditing] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [passwordValues, setPasswordValues] = useState<Record<string, string>>(
    EMPTY_PASSWORD_VALUES,
  )
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleStartEditing = () => {
    setIsEditing(true)
    setProfileError(null)
    requestAnimationFrame(() => nameInputRef.current?.focus())
  }

  const handleCancelEditing = () => {
    setDraft(savedProfile)
    setIsEditing(false)
    setProfileError(null)
  }

  const handleProfileSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!draft.name.trim()) {
      setProfileError('Please enter your name.')
      return
    }
    if (!isValidEmail(draft.email)) {
      setProfileError('Please enter a valid email address.')
      return
    }

    const updated: UserProfileValues = {
      name: draft.name.trim(),
      role: draft.role,
      email: draft.email.trim(),
    }
    setSavedProfile(updated)
    setDraft(updated)
    setIsEditing(false)
    setProfileError(null)
    setStatusNotice('Profile details updated.')
  }

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const current = passwordValues.currentPassword ?? ''
    const next = passwordValues.newPassword ?? ''
    const confirm = passwordValues.confirmPassword ?? ''

    if (!current) {
      setPasswordError('Please enter your current password.')
      return
    }
    if (next.length < 8) {
      setPasswordError('New password must be at least 8 characters.')
      return
    }
    if (next !== confirm) {
      setPasswordError('New passwords do not match.')
      return
    }

    setPasswordValues(EMPTY_PASSWORD_VALUES)
    setPasswordError(null)
    setShowPasswordModal(false)
    setStatusNotice('Password updated successfully.')
  }

  const inputBaseClass = (editable: boolean) =>
    `h-10 w-full rounded-md border px-3.5 text-xs outline-none transition ${
      editable
        ? 'border-slate-200 bg-white text-slate-800 focus:border-[#22CBE6] focus:ring-2 focus:ring-[#22CBE6]/20'
        : 'border-slate-200/90 bg-white text-slate-400'
    }`

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <SquareUser className="h-7 w-7" strokeWidth={1.9} />
          </span>
          <div className="leading-tight">
            <h1 className="text-lg font-medium text-heading">User Profile</h1>
            <p className="mt-0.5 text-[11.5px] text-slate-500">
              Manage Your Profile Details
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <button
            type="button"
            onClick={handleStartEditing}
            className={HEADER_BTN_CLASS}
          >
            Edit Fields
          </button>

          <button
            type="button"
            onClick={() => {
              setPasswordValues(EMPTY_PASSWORD_VALUES)
              setPasswordError(null)
              setShowPasswordModal(true)
            }}
            className={HEADER_BTN_CLASS}
          >
            Change Password
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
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

      <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-6">
        <form onSubmit={handleProfileSave} noValidate>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="up-name" className="sr-only">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="up-name"
                type="text"
                readOnly={!isEditing}
                value={draft.name}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, name: e.target.value }))
                  if (profileError) setProfileError(null)
                }}
                placeholder="Full Name"
                className={inputBaseClass(isEditing)}
              />
            </div>

            <div>
              <label htmlFor="up-role" className="sr-only">
                Role
              </label>
              <input
                id="up-role"
                type="text"
                readOnly
                value={draft.role}
                aria-readonly="true"
                className={inputBaseClass(false)}
              />
            </div>

            <div>
              <label htmlFor="up-email" className="sr-only">
                Email Address
              </label>
              <input
                id="up-email"
                type="email"
                readOnly={!isEditing}
                value={draft.email}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, email: e.target.value }))
                  if (profileError) setProfileError(null)
                }}
                placeholder="Email Address"
                className={inputBaseClass(isEditing)}
              />
            </div>
          </div>

          {profileError && (
            <p role="alert" className="mt-3 text-xs font-medium text-red-600">
              {profileError}
            </p>
          )}

          {isEditing && (
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={handleCancelEditing}
                className="h-9 cursor-pointer rounded-md border border-slate-200 px-4 text-xs font-medium text-slate-600 transition-colors hover:text-accent"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-md bg-accent px-5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Save Changes
              </button>
            </div>
          )}
        </form>
      </section>

      {showPasswordModal && (
        <DirectoryEntryModal
          title="Change Password"
          subtitle="Update your account password from here."
          fields={PASSWORD_MODAL_FIELDS}
          fieldValues={passwordValues}
          showStatus={false}
          columns={1}
          error={passwordError}
          onFieldChange={(key, value) => {
            setPasswordValues((prev) => ({ ...prev, [key]: value }))
            if (passwordError) setPasswordError(null)
          }}
          onClose={() => {
            setShowPasswordModal(false)
            setPasswordError(null)
          }}
          onSubmit={handlePasswordSubmit}
        />
      )}

      {showDeleteConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          onClick={() => setShowDeleteConfirm(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/15 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl"
          >
            <div className="bg-accent px-6 py-4 text-white">
              <h2
                id="delete-account-title"
                className="text-[17px] font-medium leading-tight"
              >
                Delete Account
              </h2>
              <p className="mt-0.5 text-xs text-sky-100/85">
                Are you sure you want to delete your account?
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs leading-relaxed text-slate-600">
                This action will remove your access to the Debitle client
                workspace.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="h-10 w-full cursor-pointer rounded-md bg-slate-100 text-xs font-medium text-accent transition-colors hover:bg-slate-200/80"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteConfirm(false)
                    navigate('/login')
                  }}
                  className="h-10 w-full cursor-pointer rounded-md bg-red-600 text-xs font-medium text-white transition-colors hover:bg-red-700"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
