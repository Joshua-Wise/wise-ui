import type { ComponentProps, JSX } from 'react'
import type { Select as SelectPrimitive } from 'radix-ui'

export function Select(props: ComponentProps<typeof SelectPrimitive.Root>): JSX.Element
export function SelectContent(props: ComponentProps<typeof SelectPrimitive.Content>): JSX.Element
export function SelectGroup(props: ComponentProps<typeof SelectPrimitive.Group>): JSX.Element
export function SelectItem(props: ComponentProps<typeof SelectPrimitive.Item>): JSX.Element
export function SelectLabel(props: ComponentProps<typeof SelectPrimitive.Label>): JSX.Element
export function SelectScrollDownButton(props: ComponentProps<typeof SelectPrimitive.ScrollDownButton>): JSX.Element
export function SelectScrollUpButton(props: ComponentProps<typeof SelectPrimitive.ScrollUpButton>): JSX.Element
export function SelectSeparator(props: ComponentProps<typeof SelectPrimitive.Separator>): JSX.Element
export function SelectTrigger(props: ComponentProps<typeof SelectPrimitive.Trigger> & { size?: 'sm' | 'default' }): JSX.Element
export function SelectValue(props: ComponentProps<typeof SelectPrimitive.Value>): JSX.Element
