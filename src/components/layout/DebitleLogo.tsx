interface DebitleLogoProps {
  collapsed?: boolean
}

/**
 * Brand mark and title shown at the top of dashboard sidebars.
 */
export function DebitleLogo({ collapsed = false }: DebitleLogoProps) {
  return (
    <div
      className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'}`}
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs"
        style={{
          background: 'linear-gradient(135deg, #17C5F2 0%, #6CE4C6 100%)',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
          <path d="M7 5.5A1.5 1.5 0 0 1 8.5 4H13c4.14 0 7 2.86 7 7.5S17.14 19 13 19H8.5A1.5 1.5 0 0 1 7 17.5v-12Zm3 1.5v9h3c2.42 0 4-1.68 4-4.5S15.42 7 13 7h-3Z" />
        </svg>
      </div>
      {!collapsed && (
        <div className="leading-none">
          <span className="block text-[18px] font-semibold tracking-tight text-heading">
            Debitle
          </span>
          <span className="mt-0.5 block text-[9.5px] font-medium tracking-[0.14em] text-slate-400 uppercase">
            DASHBOARD
          </span>
        </div>
      )}
    </div>
  )
}
