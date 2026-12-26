import type { ComponentProps, JSX, ReactNode } from 'react'
import type { IconComponent, Status } from '../config'

export type AlertProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Tint by meaning; without one the alert is a plain card. */
  status?: Status
  icon?: IconComponent
  title?: ReactNode
}

export default function Alert(props: AlertProps): JSX.Element
