import type { JSX, ReactNode } from 'react'
import type { IconComponent } from '../config'

export interface NavItem {
  to: string
  label: string
  icon: IconComponent
  /** Active only on an exact path match */
  end?: boolean
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export interface AppShellProps {
  navGroups: NavGroup[]
  /** Between the brand and the navigation */
  sidebarTop?: ReactNode
  /** At the bottom of the sidebar (usually UserMenu) */
  sidebarFooter?: ReactNode
  /** At the left of the header (usually SearchButton) */
  search?: ReactNode
  /** At the right of the header */
  headerActions?: ReactNode
  /** Between the header and the page */
  banner?: ReactNode
  children?: ReactNode
}

export default function AppShell(props: AppShellProps): JSX.Element
