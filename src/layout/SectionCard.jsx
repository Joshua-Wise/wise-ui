import { cn } from 'cn'
import { Card } from '../components/ui/card'

// Card with a title bar. Children sit edge to edge, so a Table fits
// without extra padding; pad other content with px-4 or px-6 yourself.
// It pads the cells of any table inside it to line up with the title. Pass
// `padCells={false}` for a table that sets its own cell padding, such as a
// calendar grid.
export default function SectionCard({ title, description, actions, padCells = true, className, children }) {
  return (
    <Card className={cn('gap-0 overflow-hidden py-0', padCells && '[&_td]:px-4 [&_td]:py-2.5 [&_th]:px-4', className)}>
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-4">
          <div>
            <h2 className="font-semibold">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </Card>
  )
}
