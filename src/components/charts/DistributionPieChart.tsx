import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { CHART_SURFACE } from './chartTheme'
import { ChartTooltipBody } from './ChartTooltip'

export interface PieSlice {
  name: string
  value: number
  color: string
}

export interface DistributionPieChartProps {
  data: PieSlice[]
  valueFormatter?: (value: number) => string
}

/** Generic distribution pie/donut with direct percentage labels on slices (the
 *  "relief" mitigation for any lower-contrast slot) plus a legend rendered by the
 *  caller via ChartContainer's legend slot. Reusable anywhere a small categorical
 *  distribution needs plotting. */
export function DistributionPieChart({ data, valueFormatter }: DistributionPieChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0)
  const format = valueFormatter ?? ((v: number) => String(v))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          stroke={CHART_SURFACE}
          strokeWidth={2}
          label={({ name, value }) => `${name} ${total > 0 ? Math.round((Number(value) / total) * 100) : 0}%`}
          labelLine={false}
        >
          {data.map((slice) => (
            <Cell key={slice.name} fill={slice.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null
            const slice = payload[0]
            return (
              <ChartTooltipBody
                rows={[{ label: String(slice.name), value: format(Number(slice.value)), color: String(slice.payload?.color) }]}
              />
            )
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
