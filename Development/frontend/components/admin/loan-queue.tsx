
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
  // Application data
  const [applications, setApplications] = useState<LoanApplication[]>([])

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Search and filtering
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | LoanStatus>('ALL')

  // Selected application
  const [selected, setSelected] = useState<LoanApplication | null>(null)

  // Status update loading
  const [saving, setSaving] = useState(false)

  // Load loan applications from API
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

  // Load applications when component mounts
  useEffect(() => {
    void loadApplications()
  }, [])

  // Search and filtering logic will be added in Part 2

  return (
    <div className="space-y-6">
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

      {error && (
        <AdminErrorState
          message={error}
          onRetry={() => void loadApplications()}
        />
      )}

      {/* Remaining interface will be added in Parts 2 and 3 */}
    </div>
  )
}
