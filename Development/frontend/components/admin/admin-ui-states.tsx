
import type { ReactNode } from 'react'
import { Inbox, LoaderCircle } from 'lucide-react'

// Loading State
export function AdminLoadingState({
  label = 'Loading data',
}: {
  label?: string
}) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-border bg-card p-6"
    >
      <span className="flex items-center gap-3 text-sm text-muted-foreground">
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin text-primary"
        />
        {label}…
      </span>
    </div>
  )
}

// Empty State
export function AdminEmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 text-center">
      <Inbox
        aria-hidden="true"
        className="size-9 text-muted-foreground"
      />

      <h2 className="mt-4 font-semibold text-foreground">
        {title}
      </h2>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>

      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  )
}
