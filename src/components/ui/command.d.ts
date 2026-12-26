import type { ComponentProps, JSX } from 'react'
import type { Command as CommandPrimitive } from 'cmdk'
import type { Dialog } from './dialog'

export function Command(props: ComponentProps<typeof CommandPrimitive>): JSX.Element
export function CommandDialog(props: ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}): JSX.Element
export function CommandInput(props: ComponentProps<typeof CommandPrimitive.Input>): JSX.Element
export function CommandList(props: ComponentProps<typeof CommandPrimitive.List>): JSX.Element
export function CommandEmpty(props: ComponentProps<typeof CommandPrimitive.Empty>): JSX.Element
export function CommandGroup(props: ComponentProps<typeof CommandPrimitive.Group>): JSX.Element
export function CommandItem(props: ComponentProps<typeof CommandPrimitive.Item>): JSX.Element
export function CommandShortcut(props: ComponentProps<'span'>): JSX.Element
export function CommandSeparator(props: ComponentProps<typeof CommandPrimitive.Separator>): JSX.Element
