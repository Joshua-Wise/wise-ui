import type { ComponentProps, JSX, ReactNode } from 'react'
import type { IconComponent, Status } from '../config'

export type StatTileProps = ComponentProps<'div'> & {
  label: ReactNode
  value: ReactNode
  /** Text, or any node such as a trend */
  hint?: ReactNode
  icon?: IconComponent
  /** Tints the icon circle; `primary` is the accent. */
  status?: Status | 'primary'
}

export default function StatTile(props: StatTileProps): JSX.Element
