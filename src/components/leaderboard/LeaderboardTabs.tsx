import type { LeaderboardPeriod } from '../../api/mocked'

const TABS: Array<{ key: LeaderboardPeriod; label: string }> = [
  { key: 'global', label: 'Global' },
  { key: 'week', label: 'This Week' },
]

export function LeaderboardTabs({ active, onChange }: { active: LeaderboardPeriod; onChange: (period: LeaderboardPeriod) => void }) {
  return (
    <div className="border-b border-border">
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
                ? 'border-accent text-text-primary'
                : 'border-transparent text-text-secondary hover:border-border hover:text-text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
