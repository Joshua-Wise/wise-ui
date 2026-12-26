import type { JSX } from 'react'
import type { IconComponent } from '../config'

export interface BrandMarkProps {
  /** Lucide component, or an image URL */
  icon?: string | IconComponent
  className?: string
  iconClassName?: string
}

export default function BrandMark(props: BrandMarkProps): JSX.Element | null
