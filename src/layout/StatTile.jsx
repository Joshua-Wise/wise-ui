import { cn } from 'cn'

const tints = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  destructive: 'bg-destructive/10 text-destructive',
  info: 'bg-info/10 text-info',
  primary: 'bg-primary/10 text-primary',
}

// One number on a card: a label, the value, and optionally a hint under it
// (text, or any node such as a trend) and an icon on a tinted circle. `icon` is
// a Lucide component; `status` tints it, with the same words as StatusBadge
// plus `primary` for the accent. The plain-HTML twin is `wise-stat`.
export default function StatTile({ label, value, hint, icon: Icon, status, className, ...props }) {
  return (
    <div
      className={cn('flex items-start justify-between gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-sm', className)}
      {...props}
    >
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <strong className="block text-3xl leading-tight font-semibold tracking-tight tabular-nums">{value}</strong>
        {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
      </div>
      {Icon && (
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-full', tints[status] ?? 'bg-muted text-muted-foreground')}>
          <Icon aria-hidden="true" className="size-5" />
        </span>
      )}
    </div>
  )
}
