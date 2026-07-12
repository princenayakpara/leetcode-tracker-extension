import CalendarHeatmap from 'react-calendar-heatmap'

export interface HeatmapValue {
  date: string
  count: number
}

export interface ActivityHeatmapProps {
  values: HeatmapValue[]
  startDate: Date
  endDate: Date
  onCellClick?: (value: HeatmapValue) => void
}

const SCALE_THRESHOLDS = [1, 3, 6]

function classForCount(count: number): string {
  if (count <= 0) return 'color-empty'
  if (count < SCALE_THRESHOLDS[0] + 1) return 'color-scale-1'
  if (count <= SCALE_THRESHOLDS[1]) return 'color-scale-2'
  if (count <= SCALE_THRESHOLDS[2]) return 'color-scale-3'
  return 'color-scale-4'
}

/** GitHub-style activity heatmap. Reusable anywhere a date/count series needs plotting
 *  (profile Overview today; compare/leaderboard pages could reuse it unchanged). */
export function ActivityHeatmap({ values, startDate, endDate, onCellClick }: ActivityHeatmapProps) {
  return (
    <CalendarHeatmap
      startDate={startDate}
      endDate={endDate}
      values={values}
      classForValue={(value) => classForCount((value as HeatmapValue | undefined)?.count ?? 0)}
      titleForValue={(value) => {
        const v = value as HeatmapValue | undefined
        if (!v || !v.date) return 'No sessions'
        return `${v.date}: ${v.count} session${v.count === 1 ? '' : 's'}`
      }}
      onClick={(value) => {
        const v = value as HeatmapValue | undefined
        if (v?.date && onCellClick) onCellClick(v)
      }}
      showWeekdayLabels
    />
  )
}
