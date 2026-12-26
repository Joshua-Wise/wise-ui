import type { JSX } from 'react'

export interface UserMenuProps {
  name?: string
  email?: string
  picture?: string
  onSignOut: () => void
}

export default function UserMenu(props: UserMenuProps): JSX.Element
