import type { JSX, ReactNode } from 'react'

export interface HeaderProps {
  title?: ReactNode
  search?: ReactNode
  actions?: ReactNode
}

export default function Header(props: HeaderProps): JSX.Element
