import type { ComponentProps, JSX } from 'react'
import type { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui'

export function DropdownMenu(props: ComponentProps<typeof DropdownMenuPrimitive.Root>): JSX.Element
export function DropdownMenuPortal(props: ComponentProps<typeof DropdownMenuPrimitive.Portal>): JSX.Element
export function DropdownMenuTrigger(props: ComponentProps<typeof DropdownMenuPrimitive.Trigger>): JSX.Element
export function DropdownMenuContent(props: ComponentProps<typeof DropdownMenuPrimitive.Content>): JSX.Element
export function DropdownMenuGroup(props: ComponentProps<typeof DropdownMenuPrimitive.Group>): JSX.Element
export function DropdownMenuLabel(props: ComponentProps<typeof DropdownMenuPrimitive.Label> & { inset?: boolean }): JSX.Element
export function DropdownMenuItem(props: ComponentProps<typeof DropdownMenuPrimitive.Item> & { inset?: boolean; variant?: 'default' | 'destructive' }): JSX.Element
export function DropdownMenuCheckboxItem(props: ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>): JSX.Element
export function DropdownMenuRadioGroup(props: ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>): JSX.Element
export function DropdownMenuRadioItem(props: ComponentProps<typeof DropdownMenuPrimitive.RadioItem>): JSX.Element
export function DropdownMenuSeparator(props: ComponentProps<typeof DropdownMenuPrimitive.Separator>): JSX.Element
export function DropdownMenuShortcut(props: ComponentProps<'span'>): JSX.Element
export function DropdownMenuSub(props: ComponentProps<typeof DropdownMenuPrimitive.Sub>): JSX.Element
export function DropdownMenuSubTrigger(props: ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & { inset?: boolean }): JSX.Element
export function DropdownMenuSubContent(props: ComponentProps<typeof DropdownMenuPrimitive.SubContent>): JSX.Element
