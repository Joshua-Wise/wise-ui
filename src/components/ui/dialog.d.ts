import type { ComponentProps, JSX } from 'react'
import type { Dialog as DialogPrimitive } from 'radix-ui'

export function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>): JSX.Element
export function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>): JSX.Element
export function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>): JSX.Element
export function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>): JSX.Element
export function DialogOverlay(props: ComponentProps<typeof DialogPrimitive.Overlay>): JSX.Element
export function DialogContent(props: ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }): JSX.Element
export function DialogHeader(props: ComponentProps<'div'>): JSX.Element
export function DialogFooter(props: ComponentProps<'div'> & { showCloseButton?: boolean }): JSX.Element
export function DialogTitle(props: ComponentProps<typeof DialogPrimitive.Title>): JSX.Element
export function DialogDescription(props: ComponentProps<typeof DialogPrimitive.Description>): JSX.Element
