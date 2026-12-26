import type { JSX, ReactNode } from 'react'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  confirmLabel: ReactNode
  pending?: boolean
  error?: ReactNode
  onConfirm: () => void
}

export default function ConfirmDialog(props: ConfirmDialogProps): JSX.Element
