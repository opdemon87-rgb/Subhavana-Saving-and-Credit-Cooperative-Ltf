
'use client'

import { useMemo, useState } from 'react'
import {
  CalendarDays,
  ChevronRight,
  IndianRupee,
  Search,
  UserRound,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type LoanStatus = 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED'

type LoanApplication = {
  id: string
  referenceNo: string
  fullName: string
  email: string
  phone: string
  loanType: string
  amount: number
  durationMonths: number
  purpose: string
  status: LoanStatus
  createdAt: string
}

const previewApplications: LoanApplication[] = [
  {
    id: '1',
    referenceNo: 'LN-2082-001',
    fullName: 'Bishnu Timalsina',
    email: 'bishnu@example.com',
    phone: '98XXXXXXXX',
    loanType: 'Agriculture Loan',
    amount: 350000,
    durationMonths: 36,
    purpose: 'Purchase livestock and improve animal feed for a dairy farm.',
    status: 'SUBMITTED',
    createdAt: '12 Nov 2082',
  },
  {
    id: '2',
    referenceNo: 'LN-2082-002',
    fullName: 'Sunita Maharjan',
    email: 'sunita@example.com',
    phone: '98XXXXXXXX',
    loanType: 'Business Loan',
    amount: 800000,
    durationMonths: 48,
    purpose: 'Expand a tailoring business and purchase additional machines.',
    status: 'UNDER_REVIEW',
    createdAt: '11 Nov 2082',
  },
  {
    id: '3',
    referenceNo: 'LN-2082-003',
    fullName: 'Rajesh Shrestha',
    email: 'rajesh@example.com',
    phone: '98XXXXXXXX',
    loanType: 'Home Loan',
    amount: 2500000,
    durationMonths: 120,
    purpose: 'Complete construction of a residential house.',
    status: 'APPROVED',
    createdAt: '8 Nov 2082',
  },
]

const statusStyles: Record<LoanStatus, string> = {
  SUBMITTED: 'border-amber-200 bg-amber-50 text-amber-800',
  UNDER_REVIEW: 'border-blue-200 bg-blue-50 text-blue-800',
  APPROVED: 'border-emerald-200 bg-accent text-primary',
  REJECTED: 'border-red-200 bg-red-50 text-red-700',
}

function formatNpr(amount: number) {
  return `Rs. ${amount.toLocaleString('en-IN')}`
}

export function LoanApplications() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'ALL' | LoanStatus>('ALL')
  const [selected, setSelected] = useState<LoanApplication | null>(null)

  const applications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return previewApplications.filter((application) => {
      const matchesStatus =
        status === 'ALL' || application.status === status

      const matchesQuery =
        !normalizedQuery ||
        application.referenceNo.toLowerCase().includes(normalizedQuery) ||
        application.fullName.toLowerCase().includes(normalizedQuery) ||
        application.loanType.toLowerCase().includes(normalizedQuery)

      return matchesStatus && matchesQuery
    })
  }, [query, status])

  return (
    <div>
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Lending
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Loan applications
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Review applications and manage their approval progress.
          </p>
        </div>

        <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-amber-900">
          Preview data
        </span>
      </div>

      {/* Search and Status Filters */}
      <section
        aria-label="Loan application filters"
        className="mt-8 grid gap-3 rounded-2xl border border-border bg-card p-4 md:grid-cols-[minmax(240px,1fr)_180px]"
      >
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search applicant, reference or loan type"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as 'ALL' | LoanStatus)
          }
          aria-label="Filter by status"
          className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
        >
          <option value="ALL">All statuses</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </section>

      {/* Loan Applications List */}
      <section
        aria-label="Loan applications"
        className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      >
        {applications.length === 0 ? (
          <div className="flex min-h-64 items-center justify-center px-6 text-center">
            <p className="text-sm text-muted-foreground">
              No applications found.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {applications.map((application) => (
              <li key={application.id}>
                <button
                  type="button"
                  onClick={() => setSelected(application)}
                  className="group flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-secondary/60 sm:px-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <IndianRupee
                      aria-hidden="true"
                      className="size-5"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold text-primary">
                        {application.referenceNo}
                      </p>

                      <span
                        className={cn(
                          'rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                          statusStyles[application.status],
                        )}
                      >
                        {application.status.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-semibold">
                      {application.fullName} · {application.loanType}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatNpr(application.amount)} ·{' '}
                      {application.durationMonths} months
                    </p>
                  </div>

                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Application Details Drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="loan-review-heading"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/40"
          onClick={() => setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-lg overflow-y-auto bg-background p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-primary">
                  {selected.referenceNo}
                </p>

                <h2
                  id="loan-review-heading"
                  className="mt-2 text-xl font-bold"
                >
                  Loan application
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close loan application"
                className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            {/* Applicant and Submission Information */}
            <div className="mt-6 grid gap-3 rounded-xl border border-border bg-secondary/40 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Applicant
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                  <UserRound
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  {selected.fullName}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Submitted
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                  <CalendarDays
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  {selected.createdAt}
                </p>
              </div>
            </div>

            {/* Loan and Contact Details */}
            <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
              {[
                ['Loan type', selected.loanType],
                ['Requested amount', formatNpr(selected.amount)],
                ['Duration', `${selected.durationMonths} months`],
                ['Email', selected.email],
                ['Phone', selected.phone],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 px-4 py-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    {label}
                  </dt>

                  <dd className="text-right text-sm font-medium">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Loan Purpose */}
            <div className="mt-6">
              <p className="text-sm font-semibold">Purpose</p>

              <p className="mt-2 rounded-xl border border-border p-4 text-sm leading-7 text-muted-foreground">
                {selected.purpose}
              </p>
            </div>

            {/* Status editing and review notes will be added in Part 5 */}
          </aside>
        </div>
      )}
    </div>
  )
}
