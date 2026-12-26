import type { JSX, ReactNode } from 'react'
import type { NavGroup } from './AppShell'

export interface AppSidebarProps {
  navGroups: NavGroup[]
  top?: ReactNode
  footer?: ReactNode
}

export default function AppSidebar(props: AppSidebarProps): JSX.Element
