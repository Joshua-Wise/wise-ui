import type { JSX, ReactNode } from 'react'

export interface SearchButtonProps {
  label?: string
  onClick?: () => void
}

export function SearchButton(props: SearchButtonProps): JSX.Element

export interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  placeholder?: string
  query: string
  onQueryChange: (query: string) => void
  loading?: boolean
  /** CommandGroup and CommandItem results, already filtered by the app */
  children?: ReactNode
}

export default function CommandMenu(props: CommandMenuProps): JSX.Element
