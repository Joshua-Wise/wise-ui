import type { JSX, ReactNode } from 'react'
import type { Status as BaseStatus } from '../config'

export type Status = BaseStatus | 'neutral'

export interface StatusBadgeProps {
  /** What it means, never a color name. Default 'neutral'. */
  status?: Status
  className?: string
  children?: ReactNode
}

export default function StatusBadge(props: StatusBadgeProps): JSX.Element
