
import type { ReactNode } from 'react'
import {
  AlertCircle,
  Inbox,
  LoaderCircle,
} from 'lucide-react'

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

// Error State
export function AdminErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0"
        />

        <div>
          <h2 className="font-semibold">
            Couldn’t load this section
          </h2>

          <p className="mt-1 text-sm">
            {message}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 rounded-lg border border-red-300 px-3 py-1.5 text-sm font-semibold hover:bg-red-100"
            >
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// Status Badge
export function AdminStatusBadge({
  status,
}: {
  status: string
}) {
  const normalized = status.toUpperCase()

  const style =
    normalized.includes('VERIFIED') ||
    normalized.includes('APPROVED') ||
    normalized.includes('RESOLVED') ||
    normalized.includes('PUBLISHED') ||
    normalized === 'ACTIVE'
      ? 'border-emerald-200 bg-accent text-primary'
      : normalized.includes('REJECTED') ||
          normalized.includes('FAILED') ||
          normalized.includes('OVERDUE')
        ? 'border-red-200 bg-red-50 text-red-700'
        : 'border-amber-200 bg-amber-50 text-amber-800'

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${style}`}
    >
      {status.replaceAll('_', ' ')}
    </span>
  )
}
