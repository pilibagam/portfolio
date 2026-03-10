import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"

export interface Column<T> {
  id: string
  header: string
  accessor: keyof T | ((row: T) => React.ReactNode)
  className?: string
  /** If set, this column header is sortable; value is the key passed to onSort */
  sortKey?: string
}

export interface SortConfig {
  sortKey: string
  sortDir: "asc" | "desc"
  onSort: (key: string) => void
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (row: T) => string
  onRowClick?: (row: T) => void
  emptyMessage?: string
  className?: string
  sortConfig?: SortConfig
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  onRowClick,
  emptyMessage = "No data found",
  className,
  sortConfig,
}: DataTableProps<T>) {
  return (
    <div className={cn("rounded-md border border-[var(--border)]", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map(col => (
              <TableHead key={col.id} className={col.className}>
                {col.sortKey && sortConfig ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--foreground)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                    onClick={() => sortConfig.onSort(col.sortKey!)}
                  >
                    {col.header}
                    {sortConfig.sortKey === col.sortKey ? (
                      sortConfig.sortDir === "asc" ? (
                        <ArrowUp className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowDown className="h-3.5 w-3.5" />
                      )
                    ) : (
                      <ArrowUpDown className="h-3.5 w-3.5 opacity-50" />
                    )}
                  </button>
                ) : (
                  col.header
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-[var(--muted-foreground)]">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            data.map(row => (
              <TableRow
                key={keyExtractor(row)}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? "cursor-pointer" : undefined}
              >
                {columns.map(col => {
                  const value =
                    typeof col.accessor === "function"
                      ? col.accessor(row)
                      : (row[col.accessor] as React.ReactNode)
                  return (
                    <TableCell key={col.id} className={col.className}>
                      {value}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
