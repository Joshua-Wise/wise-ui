import type { JSX, ReactNode } from 'react'

export interface SectionCardProps {
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
  /** false leaves the cells of tables inside alone, for a table with its own cell padding. Default true. */
  padCells?: boolean
  className?: string
  children?: ReactNode
}

export default function SectionCard(props: SectionCardProps): JSX.Element
