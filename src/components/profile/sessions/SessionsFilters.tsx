import { FilterBar, FilterDateInput, FilterSelect } from '../../common/FilterBar'
import { DIFFICULTY_ORDER } from '../../../utils/difficulty'
import { VERDICT_OPTIONS } from '../../../utils/verdict'
import type { Difficulty, Verdict } from '../../../api/types'

export interface SessionsFiltersProps {
  difficulty: Difficulty | 'all'
  verdict: Verdict | 'all'
  dateFrom: string | null
  dateTo: string | null
  onDifficultyChange: (difficulty: Difficulty | 'all') => void
  onVerdictChange: (verdict: Verdict | 'all') => void
  onDateRangeChange: (from: string | null, to: string | null) => void
}

export function SessionsFilters({
  difficulty,
  verdict,
  dateFrom,
  dateTo,
  onDifficultyChange,
  onVerdictChange,
  onDateRangeChange,
}: SessionsFiltersProps) {
  return (
    <FilterBar>
      <FilterSelect
        label="Difficulty"
        value={difficulty}
        onChange={(v) => onDifficultyChange(v as Difficulty | 'all')}
        options={[{ value: 'all', label: 'All' }, ...DIFFICULTY_ORDER.map((d) => ({ value: d, label: d }))]}
      />
      <FilterSelect
        label="Verdict"
        value={verdict}
        onChange={(v) => onVerdictChange(v as Verdict | 'all')}
        options={[{ value: 'all', label: 'All' }, ...VERDICT_OPTIONS.map((v) => ({ value: v, label: v }))]}
      />
      <FilterDateInput label="From" value={dateFrom ?? ''} onChange={(v) => onDateRangeChange(v || null, dateTo)} />
      <FilterDateInput label="To" value={dateTo ?? ''} onChange={(v) => onDateRangeChange(dateFrom, v || null)} />
    </FilterBar>
  )
}
