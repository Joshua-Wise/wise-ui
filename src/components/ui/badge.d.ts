import type { ComponentProps, JSX } from 'react'

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'

export type BadgeProps = ComponentProps<'span'> & {
  variant?: BadgeVariant
  asChild?: boolean
}

export function Badge(props: BadgeProps): JSX.Element
export function badgeVariants(options?: { variant?: BadgeVariant | null; className?: string }): string
