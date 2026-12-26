import type { ComponentProps, JSX } from 'react'
import type { Tooltip as TooltipPrimitive } from 'radix-ui'

export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>): JSX.Element
export function TooltipTrigger(props: ComponentProps<typeof TooltipPrimitive.Trigger>): JSX.Element
export function TooltipContent(props: ComponentProps<typeof TooltipPrimitive.Content>): JSX.Element
export function TooltipProvider(props: ComponentProps<typeof TooltipPrimitive.Provider>): JSX.Element
