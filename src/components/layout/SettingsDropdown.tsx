import { Bell, HelpCircle, Settings } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  SETTINGS_MENU_ITEMS,
  type SettingsMenuItem,
} from '../../data/clientDashboard'

/**
 * Top-right notification, help, and settings pill with dropdown menu.
 */
export function SettingsDropdown() {
  const navigate = useNavigate()
  const location = useLocation()
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleSelectItem = (item: SettingsMenuItem) => {
    setOpen(false)
    navigate(item.to)
  }

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-0.5 rounded-full border border-slate-100 bg-white px-2 py-1 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:gap-1 sm:px-2.5 sm:py-1">
        <button
          type="button"
          aria-label="Notifications"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-50 hover:text-accent"
        >
          <Bell className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-label="Help"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-50 hover:text-accent"
        >
          <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-label="Settings"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
            open
              ? 'bg-accent text-white shadow-xs'
              : 'text-slate-500 hover:bg-slate-50 hover:text-accent'
          }`}
        >
          <Settings className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          aria-label="Settings menu"
          className="absolute top-full right-0 z-50 mt-2.5 w-[224px] rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
        >
          {SETTINGS_MENU_ITEMS.map((item) => {
            const isActive =
              item.tone !== 'danger' && location.pathname.startsWith(item.to)
            const isDanger = item.tone === 'danger'

            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                onClick={() => handleSelectItem(item)}
                className={`block w-full cursor-pointer rounded-lg px-4 py-2.5 text-right text-[13px] font-medium transition-colors ${
                  isDanger
                    ? 'text-red-500 hover:bg-red-50/70'
                    : isActive
                      ? 'bg-slate-100/90 text-accent'
                      : 'text-accent hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
