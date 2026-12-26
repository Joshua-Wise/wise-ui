import type { JSX, ReactNode } from 'react'
import type { AppConfig, Theme } from '../config'

export type { Theme }

export interface ThemeProviderProps {
  config: AppConfig
  children?: ReactNode
}

export function ThemeProvider(props: ThemeProviderProps): JSX.Element

export function useTheme(): {
  theme: Theme
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: Theme) => void
}

export function useAppConfig(): AppConfig
