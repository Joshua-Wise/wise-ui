import type { ComponentProps, JSX } from 'react'
import type { Dialog as SheetPrimitive } from 'radix-ui'

export function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>): JSX.Element
export function SheetTrigger(props: ComponentProps<typeof SheetPrimitive.Trigger>): JSX.Element
export function SheetClose(props: ComponentProps<typeof SheetPrimitive.Close>): JSX.Element
export function SheetContent(props: ComponentProps<typeof SheetPrimitive.Content> & {
  side?: 'top' | 'right' | 'bottom' | 'left'
  showCloseButton?: boolean
}): JSX.Element
export function SheetHeader(props: ComponentProps<'div'>): JSX.Element
export function SheetFooter(props: ComponentProps<'div'>): JSX.Element
export function SheetTitle(props: ComponentProps<typeof SheetPrimitive.Title>): JSX.Element
export function SheetDescription(props: ComponentProps<typeof SheetPrimitive.Description>): JSX.Element
