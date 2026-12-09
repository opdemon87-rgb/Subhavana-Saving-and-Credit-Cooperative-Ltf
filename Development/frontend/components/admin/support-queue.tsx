
'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Headset, Search } from 'lucide-react'
import { apiGet, apiPatch, ApiError } from '@/lib/api-client'
import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

type SupportStatus = 'RECEIVED' | 'IN_PROGRESS' | 'RESOLVED'

type SupportRequest = {
  id: string
  ticketNo: string
  anonymous: boolean
  fullName: string | null
  email: string | null
  phone: string | null
  category: string
  subject: string
  message: string
  status: SupportStatus
  createdAt: string
}

export function SupportQueue() {
  const [requests, setRequests] = useState<SupportRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | SupportStatus>('ALL')
  const [selected, setSelected] = useState<SupportRequest | null>(null)
  const [saving, setSaving] = useState(false)

  async function loadRequests() {
    setLoading(true)
    setError(null)

    try {
      setRequests(
        await apiGet<SupportRequest[]>('/api/admin/support'),
      )
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not load support requests',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadRequests()
  }, [])

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Member services
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Support inbox
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Support requests and workflow status from the database.
        </p>
      </header>

      {error && (
        <AdminErrorState
          message={error}
          onRetry={() => void loadRequests()}
        />
      )}

      {loading ? (
        <AdminLoadingState label="Loading support requests" />
      ) : (
        <AdminEmptyState
          title="Support queue is ready"
          description="Search, filtering and request management will be added in the next parts."
        />
      )}
    </div>
  )
}
