
'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  ChevronRight,
  Search,
  UserRound,
} from 'lucide-react'
import { apiGet, apiPatch, ApiError } from '@/lib/api-client'
import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

type LoanStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'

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

function formatNpr(amount: number) {
  return `Rs. ${amount.toLocaleString('en-IN')}`
}

export function LoanQueue() {
  const [applications, setApplications] = useState<LoanApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [selected, setSelected] = useState<LoanApplication | null>(null)
  const [saving, setSaving] = useState(false)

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

  const filteredApplications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return applications.filter((application) => {
      const matchesQuery =
        !normalizedQuery ||
        application.referenceNo.toLowerCase().includes(normalizedQuery) ||
        application.fullName.toLowerCase().includes(normalizedQuery) ||
        application.loanType.toLowerCase().includes(normalizedQuery)

      const matchesFilter =
        filter === 'ALL' || application.status === filter

      return matchesQuery && matchesFilter
    })
  }, [applications, query, filter])

  async function updateStatus(
    status: Exclude<LoanStatus, 'SUBMITTED'>,
  ) {
    if (!selected) return

    setSaving(true)
    setError(null)

    try {
      const updated = await apiPatch<{
        id: string
        status: LoanStatus
      }>(
        `/api/admin/loan-applications/${encodeURIComponent(selected.id)}`,
        { status },
      )

      setApplications((current) =>
        current.map((application) =>
          application.id === updated.id
            ? { ...application, status: updated.status }
            : application,
        ),
      )

      setSelected((current) =>
        current
          ? { ...current, status: updated.status }
          : current,
      )
    } catch (cause) {
      setError(
        cause instanceof ApiError
          ? cause.message
          : 'Could not update application status',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Loan Applications
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and manage submitted loan applications.
        </p>
      </div>

      {error && (
        <AdminErrorState
          message={error}
          onRetry={loadApplications}
        />
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by applicant, reference or loan type..."
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
        >
          <option value="ALL">All applications</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {loading ? (
        <AdminLoadingState label="Loading loan applications..." />
      ) : filteredApplications.length === 0 ? (
        <AdminEmptyState
          title="No loan applications found"
          description="Try changing your search or status filter."
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="divide-y divide-border">
            {filteredApplications.map((application) => (
              <button
                key={application.id}
                type="button"
                onClick={() => setSelected(application)}
                className="flex w-full flex-col gap-4 p-4 text-left transition hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-foreground">
                        {application.referenceNo}
                      </p>
                      <AdminStatusBadge status={application.status} />
                    </div>

                    <p className="mt-1 truncate text-sm font-medium text-foreground">
                      {application.fullName}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {application.loanType}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(application.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="sm:text-right">
                    <p className="font-semibold text-foreground">
                      {formatNpr(application.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {application.durationMonths} months
                    </p>
                  </div>

                  <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="loan-detail-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-xl overflow-y-auto bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-primary">
                  {selected.referenceNo}
                </p>

                <h2
                  id="loan-detail-title"
                  className="mt-1 text-xl font-semibold text-foreground"
                >
                  Loan application
                </h2>
              </div>

              <AdminStatusBadge status={selected.status} />
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Applicant information
                </h3>

                <div className="mt-3 space-y-2 text-sm">
                  <p className="font-medium text-foreground">
                    {selected.fullName}
                  </p>
                  <p className="text-muted-foreground">
                    {selected.email}
                  </p>
                  <p className="text-muted-foreground">
                    {selected.phone}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-border p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  Submitted
                </div>

                <p className="mt-1 text-sm font-medium text-foreground">
                  {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Loan details
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">
                      Loan type
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {selected.loanType}
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">
                      Amount requested
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {formatNpr(selected.amount)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {selected.durationMonths} months
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/40 p-3">
                    <p className="text-xs text-muted-foreground">
                      Status
                    </p>
                    <div className="mt-1">
                      <AdminStatusBadge status={selected.status} />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Loan purpose
                </h3>

                <p className="mt-2 rounded-lg bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
                  {selected.purpose || 'No purpose provided.'}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              {selected.status === 'SUBMITTED' ||
              selected.status === 'UNDER_REVIEW' ? (
                <div className="flex flex-wrap gap-3">
                  {selected.status === 'SUBMITTED' && (
                    <button
                      type="button"
                      onClick={() => void updateStatus('UNDER_REVIEW')}
                      disabled={saving}
                      className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {saving ? 'Saving…' : 'Start review'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => void updateStatus('REJECTED')}
                    disabled={saving}
                    className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Reject
                  </button>

                  <button
                    type="button"
                    onClick={() => void updateStatus('APPROVED')}
                    disabled={saving}
                    className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? 'Saving…' : 'Approve'}
                  </button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  This application has a final status and cannot be changed.
                </p>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
