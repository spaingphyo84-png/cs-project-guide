export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const safe = Math.max(0, Math.min(100, value))
  return (
    <div>
      {label && (
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="text-sm text-muted">{label}</span>
          <span className="text-sm font-semibold text-accent">{safe}%</span>
        </div>
      )}
      <div className="h-2.5 rounded-full bg-muted border border-default overflow-hidden" role="progressbar" aria-valuenow={safe} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progress'}>
        <div
          className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
          style={{ width: `${safe}%` }}
        />
      </div>
    </div>
  )
}
