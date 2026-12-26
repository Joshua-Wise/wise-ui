import type { ElementType } from 'react'

/** An icon component, such as one from lucide-react. */
export type IconComponent = ElementType<{ className?: string }>

export type Theme = 'light' | 'dark' | 'system'

/** The four status meanings shared by StatusBadge, Alert and StatTile. */
export type Status = 'success' | 'warning' | 'destructive' | 'info'

export interface AppConfig {
  /** App name: sidebar, sign-in page, page title */
  name: string
  /** localStorage key for the user's theme choice, unique per app */
  themeStorageKey: string
  /** Line under the name */
  tagline?: string
  /** Lucide component, or an image URL */
  icon?: string | IconComponent
  /** CSS color(s); blue if left out */
  accent?: string | { light: string; dark?: string; foreground?: string }
  /** Shown at the bottom of the sign-in page */
  version?: string
  /** Shown next to the version */
  orgName?: string
  /** Defaults to 'system' */
  defaultTheme?: Theme
}

export function defineAppConfig<T extends AppConfig>(config: T): T
