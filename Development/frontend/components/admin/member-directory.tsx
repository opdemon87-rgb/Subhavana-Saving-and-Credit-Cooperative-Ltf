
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

  const filteredMembers = useMemo(() => {
    const search = query.trim().toLowerCase()

    return members.filter((member) => {
      const matchesSearch =
        !search ||
        [member.fullName, member.email, member.phone].some(
          (value) => value.toLowerCase().includes(search),
        )

      return (
        matchesSearch &&
        (kycFilter === 'ALL' || member.kycStatus === kycFilter)
      )
    })
  }, [members, query, kycFilter])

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

      <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email or phone"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm"
          />
        </div>

        <select
          value={kycFilter}
          onChange={(event) =>
            setKycFilter(event.target.value as 'ALL' | KycStatus)
          }
          aria-label="Filter by KYC status"
          className="h-10 rounded-lg border border-border bg-background px-3 text-sm sm:w-48"
        >
          <option value="ALL">All KYC statuses</option>
          <option value="PENDING">Pending</option>
          <option value="VERIFIED">Verified</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </section>

      {loading ? (
        <AdminLoadingState label="Loading member records" />
      ) : !error && filteredMembers.length === 0 ? (
        <AdminEmptyState
          title={
            members.length === 0
              ? 'No members yet'
              : 'No members match'
          }
          description={
            members.length === 0
              ? 'Member records will appear here when available.'
              : 'Try a different search or KYC filter.'
          }
        />
      ) : !error ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-border bg-secondary/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Member</th>
                <th className="px-5 py-3 font-medium">Phone</th>
                <th className="px-5 py-3 font-medium">Province</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">KYC</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold">
                      {member.fullName}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {member.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {member.phone}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" />
                      {member.province || '—'}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {member.role}
                  </td>

                  <td className="px-5 py-4">
                    <AdminStatusBadge status={member.kycStatus} />
                  </td>

                  <td className="px-5 py-4">
                    {new Date(member.memberSince).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(member)}
                      className="rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-secondary"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-review-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-md overflow-y-auto bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="member-review-title"
              className="text-xl font-bold"
            >
              Review KYC
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {selected.fullName} · {selected.email}
            </p>

            <div className="mt-6 space-y-3 rounded-xl border border-border p-4 text-sm">
              <p>
                <span className="text-muted-foreground">Phone:</span>{' '}
                {selected.phone}
              </p>

              <p>
                <span className="text-muted-foreground">Province:</span>{' '}
                {selected.province || '—'}
              </p>

              <p>
                <span className="text-muted-foreground">Role:</span>{' '}
                {selected.role}
              </p>

              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">Status:</span>
                <AdminStatusBadge status={selected.kycStatus} />
              </p>
            </div>

            {selected.role !== 'MEMBER' ||
            selected.kycStatus !== 'PENDING' ? (
              <p className="mt-5 text-sm text-muted-foreground">
                Only pending member KYC records can be reviewed.
              </p>
            ) : (
              <div className="mt-6 rounded-lg bg-muted/40 p-4">
                <p className="text-sm font-medium">
                  KYC review required
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  This member is eligible for KYC verification.
                  You can approve or reject the KYC status in the
                  next step.
                </p>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
