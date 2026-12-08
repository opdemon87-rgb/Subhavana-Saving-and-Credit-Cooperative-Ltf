
'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  ChevronRight,
  Search,
  UserRound,
} from 'lucide-react'

import {
  apiGet,
  apiPatch,
  ApiError,
} from '@/lib/api-client'

import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

// Loan application status
type LoanStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'

// Loan application data structure
type LoanApplication = {
  id: string
  referenceNo: string
  fullName: string
  email: string
  phone: string
  loanType: string
  amount: number
  durationMonths: number
  purpose: string | null
  status: LoanStatus
  createdAt: string
}

// Currency formatting
function formatNpr(amount: number) {
  return `Rs. ${amount.toLocaleString('en-IN')}`
}

// Loan Queue Component
export function LoanQueue() {
  const [applications, setApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | LoanStatus>('ALL')

  const [selected, setSelected] = useState<LoanApplication | null>(null)
  const [saving, setSaving] = useState(false)

  // Load loan applications
  async function loadApplications() {
    setLoading(true)
    setError(null)

    try {
      const data = await apiGet<LoanApplication[]>(
        '/api/admin/loan-applications',
      )

      setApplications(data)
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not load loan applications',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadApplications()
  }, [])

  // Search and filter applications
  const filteredApplications = useMemo(() => {
    const search = query.trim().toLowerCase()

    return applications.filter((application) => {
      const matches = [
        application.referenceNo,
        application.fullName,
        application.loanType,
      ].some((value) => value.toLowerCase().includes(search))

      return (
        matches &&
        (filter === 'ALL' || filter === application.status)
      )
    })
  }, [applications, query, filter])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Lending
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Loan applications
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Applications and review status from the cooperative database.
        </p>
      </header>

      {/* Error State */}
      {error && (
        <AdminErrorState
          message={error}
          onRetry={() => void loadApplications()}
        />
      )}

      {/* Search and Filters */}
      <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search applicant, reference or loan type"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value as 'ALL' | LoanStatus)
          }
          aria-label="Filter by status"
          className="h-10 rounded-lg border border-border bg-background px-3 text-sm sm:w-52"
        >
          <option value="ALL">All statuses</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </section>

      {/* Loading State */}
      {loading ? (
        <AdminLoadingState label="Loading loan applications" />
      ) : !error && filteredApplications.length === 0 ? (
        /* Empty State */
        <AdminEmptyState
          title={
            applications.length === 0
              ? 'No loan applications'
              : 'No applications match'
          }
          description={
            applications.length === 0
              ? 'New applications will appear here.'
              : 'Try a different search or status filter.'
          }
        />
      ) : !error ? (
        /* Applications List */
        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {filteredApplications.map((application) => (
              <li key={application.id}>
                <button
                  type="button"
                  onClick={() => setSelected(application)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-secondary/40"
                >
                  {/* Applicant Icon */}
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-5" />
                  </span>

                  {/* Application Information */}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">
                        {application.referenceNo}
                      </span>

                      <AdminStatusBadge status={application.status} />
                    </span>

                    <span className="mt-1 block text-sm">
                      {application.fullName} · {application.loanType}
                    </span>

                    <span className="mt-1 block text-xs text-muted-foreground">
                      {new Date(application.createdAt).toLocaleString()}
                    </span>
                  </span>

                  {/* Loan Amount */}
                  <span className="hidden text-right sm:block">
                    <span className="block font-semibold">
                      {formatNpr(application.amount)}
                    </span>

                    <span className="mt-1 block text-xs text-muted-foreground">
                      {application.durationMonths} months
                    </span>
                  </span>

                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Application Details Drawer will be added in Part 3 */}
    </div>
  )
}
