import { cn } from 'cn'

const styles = {
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/10 text-warning',
  destructive: 'border-destructive/30 bg-destructive/10 text-destructive',
  info: 'border-info/30 bg-info/10 text-info',
}

// A message in a box, tinted by what it means. `status` takes the same words
// as StatusBadge; without one the alert is a plain card. `icon` is a Lucide
// component. The plain-HTML twin is `alert wise-alert`.
export default function Alert({ status, icon: Icon, title, className, children, ...props }) {
  return (
    <div
      role={status === 'destructive' ? 'alert' : 'status'}
      data-status={status}
      className={cn(
        'grid gap-0.5 rounded-lg border px-4 py-3 text-start text-sm',
        Icon && 'grid-cols-[auto_1fr] gap-x-2.5',
        styles[status] ?? 'bg-card text-card-foreground',
        className,
      )}
      {...props}
    >
      {Icon && <Icon aria-hidden="true" className={cn('size-4 translate-y-0.5', title && children && 'row-span-2')} />}
      {title && <div className="font-medium">{title}</div>}
      {children && (
        <div className={cn('text-balance md:text-pretty', Icon && 'col-start-2', !status && 'text-muted-foreground')}>
          {children}
        </div>
      )}
    </div>
  )
}
