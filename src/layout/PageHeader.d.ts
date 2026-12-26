import type { JSX, ReactNode } from 'react'

export interface PageProps {
  className?: string
  children?: ReactNode
}

export function Page(props: PageProps): JSX.Element

export interface PageHeaderProps {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  className?: string
}

export default function PageHeader(props: PageHeaderProps): JSX.Element
