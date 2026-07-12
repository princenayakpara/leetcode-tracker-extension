import type { ReactNode } from 'react'

/** One-row filter strip — filters live above charts/tables, never scattered per-widget. */
export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-3">{children}</div>
}

export interface FilterSelectOption {
  value: string
  label: string
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: FilterSelectOption[]
  onChange: (value: string) => void
}) {
  return (
    <label className="flex items-center gap-1.5 text-sm text-text-secondary">
      {label}
      <select
        className="rounded-md border border-border bg-surface px-2 py-1 text-sm text-text-primary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function FilterDateInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="flex items-center gap-1.5 text-sm text-text-secondary">
      {label}
      <input
        type="date"
        className="rounded-md border border-border bg-surface px-2 py-1 text-sm text-text-primary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
