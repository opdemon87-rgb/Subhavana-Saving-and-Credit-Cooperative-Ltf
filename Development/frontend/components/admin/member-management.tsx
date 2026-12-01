
'use client'

import { useMemo, useState } from 'react'
import {
  BadgeCheck,
  ChevronRight,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type KycStatus = 'PENDING' | 'VERIFIED' | 'REJECTED'
type AccountRole = 'MEMBER' | 'STAFF' | 'ADMIN'

type Member = {
  id: string
  fullName: string
  email: string
  phone: string
  province: string
  role: AccountRole
  kycStatus: KycStatus
  memberSince: string
}

const previewMembers: Member[] = [
  {
    id: '1',
    fullName: 'Asha Shrestha',
    email: 'asha@demo.coop.np',
    phone: '9800000103',
    province: 'Bagmati',
    role: 'MEMBER',
    kycStatus: 'VERIFIED',
    memberSince: '2080-03-12',
  },
  {
    id: '2',
    fullName: 'Bikash Rai',
    email: 'bikash@demo.coop.np',
    phone: '9800000104',
    province: 'Koshi',
    role: 'MEMBER',
    kycStatus: 'PENDING',
    memberSince: '2082-01-08',
  },
  {
    id: '3',
    fullName: 'Mina Thapa',
    email: 'mina@demo.coop.np',
    phone: '9800000105',
    province: 'Gandaki',
    role: 'MEMBER',
    kycStatus: 'REJECTED',
    memberSince: '2081-09-20',
  },
  {
    id: '4',
    fullName: 'Ramesh Chaudhary',
    email: 'ramesh@demo.coop.np',
    phone: '9800000106',
    province: 'Lumbini',
    role: 'MEMBER',
    kycStatus: 'PENDING',
    memberSince: '2082-02-14',
  },
  {
    id: '5',
    fullName: 'Sita Yadav',
    email: 'sita@demo.coop.np',
    phone: '9800000107',
    province: 'Madhesh',
    role: 'MEMBER',
    kycStatus: 'VERIFIED',
    memberSince: '2079-11-02',
  },
  {
    id: '6',
    fullName: 'Demo Staff',
    email: 'staff@demo.coop.np',
    phone: '9800000102',
    province: 'Bagmati',
    role: 'STAFF',
    kycStatus: 'VERIFIED',
    memberSince: '2078-05-01',
  },
]

const kycStyles: Record<KycStatus, string> = {
  PENDING: 'border-amber-200 bg-amber-50 text-amber-800',
  VERIFIED: 'border-emerald-200 bg-accent text-primary',
  REJECTED: 'border-red-200 bg-red-50 text-red-700',
}

const provinces = [
  'All provinces',
  'Bagmati',
  'Koshi',
  'Madhesh',
  'Gandaki',
  'Lumbini',
  'Karnali',
  'Sudurpashchim',
]

export function MemberManagement() {
  const [members, setMembers] = useState(previewMembers)
  const [query, setQuery] = useState('')
  const [kycFilter, setKycFilter] = useState<'ALL' | KycStatus>('ALL')
  const [provinceFilter, setProvinceFilter] = useState('All provinces')
  const [roleFilter, setRoleFilter] = useState<'ALL' | AccountRole>('ALL')
  const [selected, setSelected] = useState<Member | null>(null)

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

      const matchesProvince =
        provinceFilter === 'All provinces' ||
        member.province === provinceFilter

      const matchesRole =
        roleFilter === 'ALL' || member.role === roleFilter

      return (
        matchesSearch &&
        matchesKyc &&
        matchesProvince &&
        matchesRole
      )
    })
  }, [members, query, kycFilter, provinceFilter, roleFilter])

  function savePreviewStatus() {
    if (!selected) return

    setMembers((current) =>
      current.map((member) =>
        member.id === selected.id ? selected : member,
      ),
    )

    setSelected(null)
  }

  const totalMembers = members.length
  const verifiedMembers = members.filter(
    (member) => member.kycStatus === 'VERIFIED',
  ).length
  const pendingMembers = members.filter(
    (member) => member.kycStatus === 'PENDING',
  ).length
  const rejectedMembers = members.filter(
    (member) => member.kycStatus === 'REJECTED',
  ).length

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Member Management
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View members, manage account details and review KYC status.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          {totalMembers} members
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Total members
            </p>
            <Users className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {totalMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Registered accounts
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Verified KYC
            </p>
            <BadgeCheck className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {verifiedMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Verified member accounts
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Pending KYC
            </p>
            <ChevronRight className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {pendingMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Awaiting verification
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Rejected KYC
            </p>
            <X className="h-5 w-5 text-red-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {rejectedMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Rejected applications
          </p>
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, email or phone..."
              className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </div>

          <select
            value={kycFilter}
            onChange={(event) =>
              setKycFilter(event.target.value as 'ALL' | KycStatus)
            }
            className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
          >
            <option value="ALL">All KYC statuses</option>
            <option value="PENDING">Pending</option>
            <option value="VERIFIED">Verified</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <select
            value={provinceFilter}
            onChange={(event) => setProvinceFilter(event.target.value)}
            className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
          >
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>

          <select
            value={roleFilter}
            onChange={(event) =>
              setRoleFilter(event.target.value as 'ALL' | AccountRole)
            }
            className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
          >
            <option value="ALL">All account roles</option>
            <option value="MEMBER">Member</option>
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
      </div>

      {/* Member table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="font-semibold text-foreground">
              Registered members
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {filteredMembers.length} result
              {filteredMembers.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-border bg-secondary/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Member</th>
                <th className="px-5 py-3 font-medium">Province</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">KYC status</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredMembers.map((member) => (
                <tr
                  key={member.id}
                  className="transition hover:bg-secondary/30"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold text-foreground">
                      {member.fullName}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {member.email}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {member.province}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
                      {member.role}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold',
                        kycStyles[member.kycStatus],
                      )}
                    >
                      {member.kycStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    {member.memberSince}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelected(member)}
                      className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:bg-secondary"
                    >
                      View details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-muted-foreground"
                  >
                    No members found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Member details drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setSelected(null)}
        >
          <aside
            onClick={(event) => event.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto border-l border-border bg-card p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  Member details
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review member information and KYC status.
                </p>
              </div>

              <button
                onClick={() => setSelected(null)}
                aria-label="Close member details"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Member profile */}
            <div className="mt-7 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {selected.fullName
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)}
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  {selected.fullName}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Member since {selected.memberSince}
                </p>
                <span className="mt-2 inline-flex rounded-md bg-secondary px-2 py-1 text-xs font-medium text-foreground">
                  {selected.role}
                </span>
              </div>
            </div>

            {/* Contact information */}
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-foreground">
                Contact information
              </h3>

              <div className="mt-3 divide-y divide-border rounded-xl border border-border">
                <div className="p-3">
                  <p className="text-xs text-muted-foreground">Email address</p>
                  <p className="mt-1 break-all text-sm font-medium text-foreground">
                    {selected.email}
                  </p>
                </div>

                <div className="p-3">
                  <p className="text-xs text-muted-foreground">Phone number</p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {selected.phone}
                  </p>
                </div>

                <div className="p-3">
                  <p className="text-xs text-muted-foreground">Province</p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {selected.province}
                  </p>
                </div>

                <div className="p-3">
                  <p className="text-xs text-muted-foreground">Account role</p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {selected.role}
                  </p>
                </div>
              </div>
            </div>

            {/* KYC review */}
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-foreground">
                KYC verification
              </h3>

              <div className="mt-3 rounded-xl border border-border p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Verification status
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Update the preview status for this member.
                    </p>
                  </div>

                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-1 text-xs font-semibold',
                      kycStyles[selected.kycStatus],
                    )}
                  >
                    {selected.kycStatus}
                  </span>
                </div>

                <select
                  value={selected.kycStatus}
                  onChange={(event) =>
                    setSelected({
                      ...selected,
                      kycStatus: event.target.value as KycStatus,
                    })
                  }
                  className="mt-4 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  <option value="PENDING">Pending</option>
                  <option value="VERIFIED">Verified</option>
                  <option value="REJECTED">Rejected</option>
                </select>

                <p className="mt-3 text-xs text-muted-foreground">
                  Preview only. This does not update the member record.
                </p>
              </div>
            </div>

            {/* Drawer actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-secondary"
              >
                Cancel
              </button>

              <button
                onClick={savePreviewStatus}
                className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-emerald-900"
              >
                Save preview
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
