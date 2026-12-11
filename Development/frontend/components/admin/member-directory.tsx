
'use client'

import { useEffect, useMemo, useState } from 'react'
import { BadgeCheck, MapPin, Search, Users } from 'lucide-react'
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
  const [kycFilter, setKycFilter] = useState('ALL')
  const [selected, setSelected] = useState<Member | null>(null)
  const [saving, setSaving] = useState(false)

  async function loadMembers() {
    setLoading(true)
    setError(null)

    try {
      const data = await apiGet<Member[]>('/api/admin/members')
      setMembers(data)
    } catch (cause) {
      setError(
        cause instanceof ApiError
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

  const pendingCount = members.filter(
    (member) => member.kycStatus === 'PENDING',
  ).length

  const verifiedCount = members.filter(
    (member) => member.kycStatus === 'VERIFIED',
  ).length

  const filteredMembers = useMemo(() => {
    const search = query.trim().toLowerCase()

    return members.filter((member) => {
      const matchesSearch =
        !search ||
        member.fullName.toLowerCase().includes(search) ||
        member.email.toLowerCase().includes(search) ||
        member.phone.includes(search)

      const matchesKyc =
        kycFilter === 'ALL' || member.kycStatus === kycFilter

      return matchesSearch && matchesKyc
    })
  }, [members, query, kycFilter])

  async function updateKyc(
    kycStatus: Exclude<KycStatus, 'PENDING'>,
  ) {
    if (!selected || saving) return

    setSaving(true)
    setError(null)

    try {
      const updated = await apiPatch<{
        id: string
        kycStatus: KycStatus
      }>(
        `/api/admin/members/${encodeURIComponent(selected.id)}`,
        { kycStatus },
      )

      setMembers((current) =>
        current.map((member) =>
          member.id === updated.id
            ? { ...member, kycStatus: updated.kycStatus }
            : member,
        ),
      )

      setSelected(null)
    } catch (cause) {
      setError(
        cause instanceof ApiError
          ? cause.message
          : 'Could not update KYC status',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Member Directory
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage registered members and review their KYC status.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm">
          <Users className="size-4 text-primary" />
          <span className="font-semibold">{members.length}</span>
          <span className="text-muted-foreground">Total members</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Pending KYC
            </p>
            <Users className="size-5 text-amber-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{pendingCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Members awaiting verification
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Verified Members
            </p>
            <BadgeCheck className="size-5 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{verifiedCount}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Successfully verified members
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-card">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, email or phone..."
              className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <select
            value={kycFilter}
            onChange={(event) => setKycFilter(event.target.value)}
            className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="ALL">All KYC statuses</option>
            <option value="PENDING">Pending</option>
            <option value="VERIFIED">Verified</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        {error && (
          <div className="p-4">
            <AdminErrorState
  message={error}
  onRetry={() => void loadMembers()}
/>
          </div>
        )}

        {loading ? (
          <div className="p-8">
            <AdminLoadingState label="Loading members..." />
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="p-8">
            <AdminEmptyState
              title="No members found"
              description="Try changing your search or KYC status filter."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Member</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Province</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-4 py-3 font-semibold">KYC Status</th>
                  <th className="px-4 py-3 font-semibold">Joined</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-muted/20">
                    <td className="px-4 py-4">
                      <div className="font-medium">{member.fullName}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {member.email}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      {member.phone}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="size-3.5 text-muted-foreground" />
                        {member.province || '—'}
                      </div>
                    </td>

                    <td className="px-4 py-4">{member.role}</td>

                    <td className="px-4 py-4">
                      <AdminStatusBadge status={member.kycStatus} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                      {new Date(member.memberSince).toLocaleDateString()}
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(member)}
                        className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition hover:bg-muted"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t px-4 py-3 text-xs text-muted-foreground">
          Showing {filteredMembers.length} of {members.length} members
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-review-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => !saving && setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-md overflow-y-auto bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id="member-review-title"
                  className="text-xl font-bold"
                >
                  Review KYC
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review member information and verification status.
                </p>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => setSelected(null)}
                className="rounded-lg px-3 py-1 text-sm text-muted-foreground hover:bg-muted disabled:opacity-50"
                aria-label="Close review panel"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 rounded-xl border p-4">
              <h3 className="font-semibold">{selected.fullName}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {selected.email}
              </p>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{selected.phone}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Province</span>
                  <span className="font-medium">
                    {selected.province || 'Not provided'}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-medium">{selected.role}</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">KYC Status</span>
                  <AdminStatusBadge status={selected.kycStatus} />
                </div>
              </div>
            </div>

            {selected.role !== 'MEMBER' ||
            selected.kycStatus !== 'PENDING' ? (
              <p className="mt-5 text-sm text-muted-foreground">
                Only pending member KYC records can be reviewed.
              </p>
            ) : (
              <div className="mt-6">
                <div className="rounded-lg bg-muted/40 p-4">
                  <h3 className="text-sm font-semibold">
                    KYC review required
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Confirm that the member&apos;s submitted information
                    has been checked before approving or rejecting
                    their KYC status.
                  </p>
                </div>

                {error && (
                  <p className="mt-3 text-sm text-red-600">{error}</p>
                )}

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void updateKyc('REJECTED')}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50"
                  >
                    {saving ? 'Saving…' : 'Reject'}
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void updateKyc('VERIFIED')}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                  >
                    {saving ? 'Saving…' : 'Verify member'}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
