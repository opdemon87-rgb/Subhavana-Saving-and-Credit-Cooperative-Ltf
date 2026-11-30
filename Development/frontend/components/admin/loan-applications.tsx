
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
  reviewNote?: string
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
    purpose:
      'Purchase livestock and improve animal feed for a dairy farm.',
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
    purpose:
      'Expand a tailoring business and purchase additional machines.',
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
  const [loanApplications, setLoanApplications] =
    useState<LoanApplication[]>(previewApplications)

  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'ALL' | LoanStatus>('ALL')
  const [selected, setSelected] = useState<LoanApplication | null>(null)
  const [reviewNote, setReviewNote] = useState('')

  const applications = useMemo(() => {
    return loanApplications.filter((application) => {
      const searchValue = query.toLowerCase()

      const matchesQuery =
        application.referenceNo.toLowerCase().includes(searchValue) ||
        application.fullName.toLowerCase().includes(searchValue) ||
        application.loanType.toLowerCase().includes(searchValue)

      const matchesStatus =
        status === 'ALL' || application.status === status

      return matchesQuery && matchesStatus
    })
  }, [loanApplications, query, status])

  function openApplication(application: LoanApplication) {
    setSelected(application)
    setReviewNote(application.reviewNote ?? '')
  }

  function closeApplication() {
    setSelected(null)
    setReviewNote('')
  }

  function savePreview() {
    if (!selected) return

    const updatedApplication: LoanApplication = {
      ...selected,
      reviewNote,
    }

    setLoanApplications((current) =>
      current.map((application) =>
        application.id === selected.id
          ? updatedApplication
          : application,
      ),
    )

    closeApplication()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Lending
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Loan applications
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review applications and manage their approval progress.
          </p>
        </div>

        <span className="w-fit rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          Preview data
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by applicant, reference or loan type..."
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary"
          />
        </div>

        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as 'ALL' | LoanStatus)
          }
          className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary sm:w-48"
        >
          <option value="ALL">All statuses</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_REVIEW">Under review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4">
          <h2 className="font-semibold text-foreground">
            Applications
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {applications.length} application(s) found
          </p>
        </div>

        <div className="divide-y divide-border">
          {applications.length > 0 ? (
            applications.map((application) => (
              <button
                key={application.id}
                type="button"
                onClick={() => openApplication(application)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-muted/40"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <IndianRupee className="size-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground">
                      {application.referenceNo}
                    </p>
                    <span
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                        statusStyles[application.status],
                      )}
                    >
                      {application.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-foreground">
                    {application.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {application.loanType}
                  </p>
                </div>

                <div className="hidden text-right sm:block">
                  <p className="font-semibold text-foreground">
                    {formatNpr(application.amount)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {application.durationMonths} months
                  </p>
                </div>

                <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
              </button>
            ))
          ) : (
            <div className="px-5 py-12 text-center">
              <Search className="mx-auto size-8 text-muted-foreground/50" />
              <p className="mt-3 font-medium text-foreground">
                No applications found
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="loan-dialog-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={closeApplication}
        >
          <aside
            className="h-full w-full max-w-xl overflow-y-auto bg-card shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  {selected.referenceNo}
                </p>
                <h2
                  id="loan-dialog-title"
                  className="mt-1 text-xl font-bold text-foreground"
                >
                  Loan application
                </h2>
              </div>

              <button
                type="button"
                onClick={closeApplication}
                aria-label="Close application details"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <section>
                <h3 className="mb-3 text-sm font-semibold text-foreground">
                  Applicant information
                </h3>

                <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                  <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-foreground">
                      {selected.fullName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selected.email}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" />
                  Submitted on {selected.createdAt}
                </div>
              </section>

              <section>
                <h3 className="mb-3 text-sm font-semibold text-foreground">
                  Loan details
                </h3>

                <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border p-4">
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Loan type
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {selected.loanType}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Requested amount
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground">
                      {formatNpr(selected.amount)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Duration
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {selected.durationMonths} months
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Phone number
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">
                      {selected.phone}
                    </dd>
                  </div>
                </dl>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  Loan purpose
                </h3>
                <p className="rounded-xl border border-border bg-muted/30 p-4 text-sm leading-relaxed text-muted-foreground">
                  {selected.purpose}
                </p>
              </section>

              <section className="space-y-4">
                <div>
                  <label
                    htmlFor="loan-status"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Application status
                  </label>

                  <select
                    id="loan-status"
                    value={selected.status}
                    onChange={(event) =>
                      setSelected((current) =>
                        current
                          ? {
                              ...current,
                              status: event.target.value as LoanStatus,
                            }
                          : null,
                      )
                    }
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                  >
                    <option value="SUBMITTED">Submitted</option>
                    <option value="UNDER_REVIEW">Under review</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="review-note"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Internal review note
                  </label>

                  <textarea
                    id="review-note"
                    rows={4}
                    value={reviewNote}
                    onChange={(event) => setReviewNote(event.target.value)}
                    placeholder="Add a note for the lending team..."
                    className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm outline-none transition focus:border-primary"
                  />
                </div>
              </section>

              <div className="flex justify-end gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={closeApplication}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={savePreview}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Save preview
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
