import { CHART_GRIDLINE, CHART_INK_PRIMARY, CHART_INK_SECONDARY, CHART_SURFACE } from './chartTheme'

export interface TooltipRow {
  label: string
  value: string
  color?: string
}

/** Shared tooltip body for every Recharts chart — consistent card styling app-wide. */
export function ChartTooltipBody({ title, rows }: { title?: string; rows: TooltipRow[] }) {
  return (
    <div
      className="rounded-md border px-3 py-2 text-xs shadow-md"
      style={{ background: CHART_SURFACE, borderColor: CHART_GRIDLINE, color: CHART_INK_PRIMARY }}
    >
      {title && <div className="mb-1 font-semibold">{title}</div>}
      <div className="space-y-0.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-2">
            {row.color && <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: row.color }} />}
            <span style={{ color: CHART_INK_SECONDARY }}>{row.label}:</span>
            <span className="font-medium">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
