import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CHART_BASELINE, CHART_GRIDLINE, CHART_INK_MUTED } from './chartTheme'
import { ChartTooltipBody } from './ChartTooltip'

export interface TimeSeriesPoint {
  date: string
  value: number
}

export interface TimeSeriesLineChartProps {
  data: TimeSeriesPoint[]
  color: string
  label: string
  yDomain?: [number, number]
  valueFormatter?: (value: number) => string
  dateFormatter?: (date: string) => string
}

/** Generic single-series time-series line — a lone series names itself via the
 *  ChartContainer title, so no legend box is rendered. Reusable across
 *  profile/compare pages (e.g. Process Score trend). */
export function TimeSeriesLineChart({
  data,
  color,
  label,
  yDomain,
  valueFormatter,
  dateFormatter,
}: TimeSeriesLineChartProps) {
  const formatValue = valueFormatter ?? ((v: number) => v.toFixed(1))
  const formatDate = dateFormatter ?? ((d: string) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={CHART_GRIDLINE} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDate}
          axisLine={{ stroke: CHART_BASELINE }}
          tickLine={false}
          tick={{ fill: CHART_INK_MUTED, fontSize: 12 }}
        />
        <YAxis
          domain={yDomain ?? ['auto', 'auto']}
          axisLine={false}
          tickLine={false}
          tick={{ fill: CHART_INK_MUTED, fontSize: 12 }}
          width={36}
        />
        <Tooltip
          cursor={{ stroke: CHART_BASELINE, strokeWidth: 1 }}
          content={({ active, payload, label: lbl }) => {
            if (!active || !payload?.length) return null
            return (
              <ChartTooltipBody
                title={formatDate(String(lbl))}
                rows={[{ label, value: formatValue(Number(payload[0].value)), color }]}
              />
            )
          }}
        />
        <Line
          type="monotone"
          dataKey="value"
          name={label}
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
