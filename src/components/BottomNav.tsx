export type NavTab = 'home' | 'scan' | 'guides'

type BottomNavProps = {
  active: NavTab
  onChange: (tab: NavTab) => void
}

const tabs: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'scan', label: 'Scan' },
  { id: 'guides', label: 'Guides' },
]

function TabIcon({ id, active }: { id: NavTab; active: boolean }) {
  const stroke = active ? '#2D5A43' : '#5C6661'

  if (id === 'home') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M3.5 8.4 10 3.2l6.5 5.2V16a1.2 1.2 0 0 1-1.2 1.2H4.7A1.2 1.2 0 0 1 3.5 16V8.4Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M8 17.2V11.4h4v5.8" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    )
  }

  if (id === 'scan') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3.2" y="3.2" width="5.4" height="5.4" rx="1.1" stroke={stroke} strokeWidth="1.6" />
        <rect x="11.4" y="3.2" width="5.4" height="5.4" rx="1.1" stroke={stroke} strokeWidth="1.6" />
        <rect x="3.2" y="11.4" width="5.4" height="5.4" rx="1.1" stroke={stroke} strokeWidth="1.6" />
        <rect x="11.4" y="11.4" width="5.4" height="5.4" rx="1.1" stroke={stroke} strokeWidth="1.6" />
      </svg>
    )
  }

  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 6h12M4 10h12M4 14h12" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 h-[65px] border-t border-border bg-white">
      <div className="flex h-full items-center justify-center gap-0.5 px-12">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`flex h-full w-[83px] flex-col items-center justify-center gap-0.5 ${
                isActive ? 'font-bold text-sage' : 'font-medium text-muted'
              }`}
            >
              <TabIcon id={tab.id} active={isActive} />
              <span className="text-[12px] leading-none">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
