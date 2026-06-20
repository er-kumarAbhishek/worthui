interface ProgressBarProps {
  current: number   // 1-indexed
  total: number
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100)

  return (
    <div className="mb-4">
      {/* Label row */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Step {current} of {total}
        </span>
        <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
          {pct}%
        </span>
      </div>

      {/* Track */}
      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-500 transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Dot indicators (only show on desktop if total is manageable) */}
      <div className="flex gap-1.5 mt-2.5 justify-center">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i < current
                ? 'w-4 h-1.5 bg-purple-500'
                : i === current - 1
                ? 'w-4 h-1.5 bg-purple-400'
                : 'w-1.5 h-1.5 bg-slate-200 dark:bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
