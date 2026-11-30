
'use client'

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
          Preview data ({previewApplications.length})
        </span>
      </div>

      {/* Search, filters and applications will be added in the next parts */}
    </div>
  )
}
