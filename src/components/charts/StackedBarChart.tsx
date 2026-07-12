import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CHART_BASELINE, CHART_GRIDLINE, CHART_INK_MUTED } from './chartTheme'
import { ChartTooltipBody } from './ChartTooltip'
import type { BarSeriesConfig } from './GroupedBarChart'

export interface StackedBarChartProps {
  data: Array<Record<string, string | number>>
  bars: BarSeriesConfig[]
  xKey: string
  valueFormatter?: (value: number) => string
}

/** Generic stacked bar — one axis, same-unit segments stacked per category. Used for
 *  error-recovery (per difficulty: WA/TLE/RE/CE attempts-to-recover) but generic
 *  enough to reuse elsewhere. */
export function StackedBarChart({ data, bars, xKey, valueFormatter }: StackedBarChartProps) {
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
                rows={payload
                  .filter((p) => Number(p.value) > 0)
                  .map((p) => ({
                    label: bars.find((b) => b.key === p.dataKey)?.label ?? String(p.dataKey),
                    value: format(Number(p.value)),
                    color: String(p.color),
                  }))}
              />
            )
          }}
        />
        {bars.map((bar, i) => (
          <Bar
            key={bar.key}
            dataKey={bar.key}
            name={bar.label}
            stackId="stack"
            fill={bar.color}
            radius={i === bars.length - 1 ? [4, 4, 0, 0] : undefined}
            maxBarSize={48}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
