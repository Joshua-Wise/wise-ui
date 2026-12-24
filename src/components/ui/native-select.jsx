import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

// shadcn/ui native select: a real <select> styled like Input, for forms
// that need an empty option or plain onChange events (Radix Select allows
// neither).
function NativeSelect({ className, ...props }) {
  return (
    <div className={cn("relative w-fit has-[select:disabled]:opacity-50", className)} data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        className="h-9 w-full min-w-0 appearance-none rounded-md border border-input bg-transparent py-1 pr-8 pl-3 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40 [&>option]:bg-popover [&>option]:text-popover-foreground"
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground opacity-50"
        aria-hidden="true"
      />
    </div>
  )
}

export { NativeSelect }
