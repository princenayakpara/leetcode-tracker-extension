import { formatScore } from '../../utils/format'

export interface ProcessScoreBadgeProps {
  score: number
  sampleSize: number
  size?: 'md' | 'lg'
}

function bandClasses(score: number): string {
  if (score >= 75) return 'bg-green-100 text-green-800 ring-green-600/20'
  if (score >= 50) return 'bg-amber-100 text-amber-800 ring-amber-600/20'
  return 'bg-red-100 text-red-800 ring-red-600/20'
}

export function ProcessScoreBadge({ score, sampleSize, size = 'md' }: ProcessScoreBadgeProps) {
  if (sampleSize < 3) {
    return (
      <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 ring-1 ring-inset ring-slate-500/20">
        Process Score — insufficient data
      </span>
    )
  }

  const sizeClasses = size === 'lg' ? 'px-4 py-2 text-lg' : 'px-3 py-1 text-sm'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset ${sizeClasses} ${bandClasses(score)}`}
    >
      Process Score: {formatScore(score)}
    </span>
  )
}
