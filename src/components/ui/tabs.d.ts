import type { ComponentProps, JSX } from 'react'
import type { Tabs as TabsPrimitive } from 'radix-ui'

export function Tabs(props: ComponentProps<typeof TabsPrimitive.Root>): JSX.Element
export function TabsList(props: ComponentProps<typeof TabsPrimitive.List>): JSX.Element
export function TabsTrigger(props: ComponentProps<typeof TabsPrimitive.Trigger>): JSX.Element
export function TabsContent(props: ComponentProps<typeof TabsPrimitive.Content>): JSX.Element
