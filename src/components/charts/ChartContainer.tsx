import type { ReactNode } from 'react'
import { CHART_INK_MUTED, CHART_INK_PRIMARY } from './chartTheme'

export interface ChartContainerProps {
  title: string
  subtitle?: string
  height?: number
  isLoading?: boolean
  isEmpty?: boolean
  emptyMessage?: string
  legend?: ReactNode
  children: ReactNode
}

/** Shared title/subtitle/legend/loading/empty wrapper for every chart in the app. */
export function ChartContainer({
  title,
  subtitle,
  height = 280,
  isLoading,
  isEmpty,
  emptyMessage = 'No data yet',
  legend,
  children,
}: ChartContainerProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: CHART_INK_PRIMARY }}>
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs" style={{ color: CHART_INK_MUTED }}>
              {subtitle}
            </p>
          )}
        </div>
        {legend}
      </div>
      <div style={{ height }} role="img" aria-label={subtitle ? `${title}: ${subtitle}` : title}>
        {isLoading ? (
          <div className="flex h-full items-center justify-center text-sm" style={{ color: CHART_INK_MUTED }}>
            Loading…
          </div>
        ) : isEmpty ? (
          <div className="flex h-full items-center justify-center text-sm" style={{ color: CHART_INK_MUTED }}>
            {emptyMessage}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  )
}
