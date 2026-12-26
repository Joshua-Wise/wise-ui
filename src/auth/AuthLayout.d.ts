import type { JSX, ReactNode } from 'react'

export interface AuthLayoutProps {
  tagline?: ReactNode
  footer?: ReactNode
  children?: ReactNode
}

export default function AuthLayout(props: AuthLayoutProps): JSX.Element
