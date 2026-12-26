import type { JSX } from 'react'
import type { ColumnDef } from '@tanstack/react-table'

export interface DataTableProps<TData> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<TData, any>[]
  data: TData[]
  pageSize?: number
  filterPlaceholder?: string
}

export default function DataTable<TData>(props: DataTableProps<TData>): JSX.Element
