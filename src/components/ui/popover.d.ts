import type { ComponentProps, JSX } from 'react'
import type { Popover as PopoverPrimitive } from 'radix-ui'

export function Popover(props: ComponentProps<typeof PopoverPrimitive.Root>): JSX.Element
export function PopoverTrigger(props: ComponentProps<typeof PopoverPrimitive.Trigger>): JSX.Element
export function PopoverContent(props: ComponentProps<typeof PopoverPrimitive.Content>): JSX.Element
