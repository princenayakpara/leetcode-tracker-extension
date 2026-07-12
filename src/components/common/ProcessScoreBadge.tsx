import { formatScore } from '../../utils/format'

export interface ProcessScoreBadgeProps {
  score: number
  sampleSize: number
  size?: 'md' | 'lg'
}

function bandClasses(score: number): string {
  if (score >= 75) return 'bg-difficulty-easy/15 text-difficulty-easy ring-difficulty-easy/30'
  if (score >= 50) return 'bg-difficulty-medium/15 text-difficulty-medium ring-difficulty-medium/30'
  return 'bg-difficulty-hard/15 text-difficulty-hard ring-difficulty-hard/30'
}

export function ProcessScoreBadge({ score, sampleSize, size = 'md' }: ProcessScoreBadgeProps) {
  if (sampleSize < 3) {
    return (
      <span className="inline-flex items-center rounded-full bg-surface-hover px-3 py-1 text-xs font-medium text-text-secondary ring-1 ring-inset ring-border">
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
