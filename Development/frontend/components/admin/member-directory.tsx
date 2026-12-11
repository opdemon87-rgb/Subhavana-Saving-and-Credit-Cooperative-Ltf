
'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  MapPin,
  Search,
  Users,
} from 'lucide-react'
import { apiGet, apiPatch, ApiError } from '@/lib/api-client'
import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

type KycStatus = 'PENDING' | 'VERIFIED' | 'REJECTED'

type Member = {
  id: string
  fullName: string
  email: string
  phone: string
  province: string | null
  role: string
  kycStatus: KycStatus
  memberSince: string
}

export function MemberDirectory() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [kycFilter, setKycFilter] = useState<'ALL' | KycStatus>('ALL')
  const [selected, setSelected] = useState<Member | null>(null)
  const [saving, setSaving] = useState(false)

  async function loadMembers() {
    setLoading(true)
    setError(null)

    try {
      setMembers(
        await apiGet<Member[]>('/api/admin/members'),
      )
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not load members',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadMembers()
  }, [])

  const pending = members.filter(
    (member) => member.kycStatus === 'PENDING',
  ).length

  const verified = members.filter(
    (member) => member.kycStatus === 'VERIFIED',
  ).length

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Members
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Member management
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Member records and KYC status from the cooperative database.
        </p>
      </header>

      {error && (
        <AdminErrorState
          message={error}
          onRetry={() => void loadMembers()}
        />
      )}

      <section
        aria-label="Member totals"
        className="grid gap-4 sm:grid-cols-3"
      >
        <article className="rounded-xl border border-border bg-card p-5">
          <Users className="size-5 text-primary" />

          <p className="mt-3 text-sm text-muted-foreground">
            Members
          </p>

          <p className="mt-1 text-2xl font-bold">
            {members.length}
          </p>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <BadgeCheck className="size-5 text-primary" />

          <p className="mt-3 text-sm text-muted-foreground">
            Verified KYC
          </p>

          <p className="mt-1 text-2xl font-bold">
            {verified}
          </p>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <BadgeCheck className="size-5 text-amber-700" />

          <p className="mt-3 text-sm text-muted-foreground">
            Pending KYC
          </p>

          <p className="mt-1 text-2xl font-bold">
            {pending}
          </p>
        </article>
      </section>

      {loading ? (
        <AdminLoadingState label="Loading member records" />
      ) : (
        <AdminEmptyState
          title="Member statistics loaded"
          description="Search, filtering and member records will be added in the next parts."
        />
      )}
    </div>
  )
}
