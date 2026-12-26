import type { ComponentProps, JSX } from 'react'
import type { Button } from './button'
import type { Input } from './input'
import type { Separator } from './separator'
import type { TooltipContent } from './tooltip'

export interface SidebarContextValue {
  state: 'expanded' | 'collapsed'
  open: boolean
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void
  /** True below 768px wide, where the sidebar is a drawer */
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean | ((open: boolean) => boolean)) => void
  toggleSidebar: () => void
}

/** Must be used inside SidebarProvider (AppShell provides one). */
export function useSidebar(): SidebarContextValue

export function SidebarProvider(
  props: ComponentProps<'div'> & {
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  },
): JSX.Element
export function Sidebar(
  props: ComponentProps<'div'> & {
    side?: 'left' | 'right'
    variant?: 'sidebar' | 'floating' | 'inset'
    collapsible?: 'offcanvas' | 'icon' | 'none'
  },
): JSX.Element
export function SidebarTrigger(props: ComponentProps<typeof Button>): JSX.Element
export function SidebarRail(props: ComponentProps<'button'>): JSX.Element
export function SidebarInset(props: ComponentProps<'main'>): JSX.Element
export function SidebarInput(props: ComponentProps<typeof Input>): JSX.Element
export function SidebarHeader(props: ComponentProps<'div'>): JSX.Element
export function SidebarFooter(props: ComponentProps<'div'>): JSX.Element
export function SidebarSeparator(props: ComponentProps<typeof Separator>): JSX.Element
export function SidebarContent(props: ComponentProps<'div'>): JSX.Element
export function SidebarGroup(props: ComponentProps<'div'>): JSX.Element
export function SidebarGroupLabel(props: ComponentProps<'div'> & { asChild?: boolean }): JSX.Element
export function SidebarGroupAction(props: ComponentProps<'button'> & { asChild?: boolean }): JSX.Element
export function SidebarGroupContent(props: ComponentProps<'div'>): JSX.Element
export function SidebarMenu(props: ComponentProps<'ul'>): JSX.Element
export function SidebarMenuItem(props: ComponentProps<'li'>): JSX.Element
export function SidebarMenuButton(
  props: ComponentProps<'button'> & {
    asChild?: boolean
    isActive?: boolean
    variant?: 'default' | 'outline'
    size?: 'default' | 'sm' | 'lg'
    /** Shown when the sidebar is collapsed to icons */
    tooltip?: string | ComponentProps<typeof TooltipContent>
  },
): JSX.Element
export function SidebarMenuAction(props: ComponentProps<'button'> & { asChild?: boolean; showOnHover?: boolean }): JSX.Element
export function SidebarMenuBadge(props: ComponentProps<'div'>): JSX.Element
export function SidebarMenuSkeleton(props: ComponentProps<'div'> & { showIcon?: boolean }): JSX.Element
export function SidebarMenuSub(props: ComponentProps<'ul'>): JSX.Element
export function SidebarMenuSubItem(props: ComponentProps<'li'>): JSX.Element
export function SidebarMenuSubButton(
  props: ComponentProps<'a'> & { asChild?: boolean; size?: 'sm' | 'md'; isActive?: boolean },
): JSX.Element
