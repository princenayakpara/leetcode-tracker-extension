import type { LeaderboardPeriod } from '../../api/mocked'

const TABS: Array<{ key: LeaderboardPeriod; label: string }> = [
  { key: 'global', label: 'Global' },
  { key: 'week', label: 'This Week' },
]

export function LeaderboardTabs({ active, onChange }: { active: LeaderboardPeriod; onChange: (period: LeaderboardPeriod) => void }) {
  return (
    <div className="border-b border-slate-200">
      <nav className="flex gap-6" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active === tab.key}
            onClick={() => onChange(tab.key)}
            className={`border-b-2 px-1 py-3 text-sm font-medium ${
              active === tab.key
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
