import { CHART_INK_SECONDARY } from './chartTheme'

export interface ChartLegendItem {
  label: string
  color: string
}

/** Simple swatch+label legend — used whenever a chart has 2+ series (color identity
 *  is never color-alone). A single-series chart names itself via its title instead. */
export function ChartLegend({ items }: { items: ChartLegendItem[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5 text-xs" style={{ color: CHART_INK_SECONDARY }}>
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}
