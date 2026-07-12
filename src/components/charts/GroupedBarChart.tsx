import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CHART_BASELINE, CHART_GRIDLINE, CHART_INK_MUTED } from './chartTheme'
import { ChartTooltipBody } from './ChartTooltip'

export interface BarSeriesConfig {
  key: string
  label: string
  color: string
}

export interface GroupedBarChartProps {
  data: Array<Record<string, string | number>>
  bars: BarSeriesConfig[]
  xKey: string
  valueFormatter?: (value: number) => string
  /** When set (and bars.length === 1), colors each bar individually by its xKey
   *  value instead of uniformly — e.g. difficulty small multiples, where each bar
   *  IS its own category (Easy/Medium/Hard) rather than a series. */
  colorByX?: Record<string, string>
}

/** Generic single- or multi-series bar chart over same-unit series. Deliberately
 *  NOT used for metrics of differing units/scales in the same call (that's a
 *  small-multiples job — see OverviewTab's per-difficulty section) to avoid a
 *  dual-axis chart. Reusable across profile/compare/leaderboard. */
export function GroupedBarChart({ data, bars, xKey, valueFormatter, colorByX }: GroupedBarChartProps) {
  const format = valueFormatter ?? ((v: number) => String(v))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={CHART_GRIDLINE} />
        <XAxis
          dataKey={xKey}
          axisLine={{ stroke: CHART_BASELINE }}
          tickLine={false}
          tick={{ fill: CHART_INK_MUTED, fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: CHART_INK_MUTED, fontSize: 12 }}
          tickFormatter={(v) => format(Number(v))}
          width={48}
        />
        <Tooltip
          cursor={{ fill: CHART_GRIDLINE, opacity: 0.5 }}
          content={({ active, label, payload }) => {
            if (!active || !payload?.length) return null
            return (
              <ChartTooltipBody
                title={String(label)}
                rows={payload.map((p) => ({
                  label: bars.find((b) => b.key === p.dataKey)?.label ?? String(p.dataKey),
                  value: format(Number(p.value)),
                  color: String(p.color),
                }))}
              />
            )
          }}
        />
        {bars.map((bar) => (
          <Bar key={bar.key} dataKey={bar.key} name={bar.label} fill={bar.color} radius={[4, 4, 0, 0]} maxBarSize={48}>
            {colorByX &&
              bars.length === 1 &&
              data.map((d, i) => <Cell key={i} fill={colorByX[String(d[xKey])] ?? bar.color} />)}
          </Bar>
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
