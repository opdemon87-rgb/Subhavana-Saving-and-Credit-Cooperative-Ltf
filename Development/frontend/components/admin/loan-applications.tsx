
'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'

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

export function LoanApplications() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'ALL' | LoanStatus>('ALL')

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
        {/* Search Input */}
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

        {/* Status Filter */}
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

      {/* Application list will be added in Part 3 */}
      <section
        aria-label="Loan applications"
        className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="flex min-h-32 items-center justify-center px-6 text-center">
          <p className="text-sm text-muted-foreground">
            {applications.length} application(s) match your filters.
            Application list coming in Part 3.
          </p>
        </div>
      </section>
    </div>
  )
}
