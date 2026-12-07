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
import {
  AdminEmptyState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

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

  const memberAccounts = members.filter((member) => member.role === 'MEMBER')
  const totalMembers = memberAccounts.length
  const verifiedMembers = memberAccounts.filter(
    (member) => member.kycStatus === 'VERIFIED',
  ).length
  const pendingMembers = memberAccounts.filter(
    (member) => member.kycStatus === 'PENDING',
  ).length
  const rejectedMembers = memberAccounts.filter(
    (member) => member.kycStatus === 'REJECTED',
  ).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Member Management
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View member accounts and review KYC status.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
          <Users aria-hidden="true" className="size-4" />
          {totalMembers} members
        </div>
      </div>

      <section aria-label="Member summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Total members
            </p>
            <Users aria-hidden="true" className="size-5 text-primary" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">{totalMembers}</p>
          <p className="mt-1 text-xs text-muted-foreground">Member accounts</p>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Verified KYC
            </p>
            <BadgeCheck aria-hidden="true" className="size-5 text-emerald-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {verifiedMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Verified member accounts
          </p>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Pending KYC
            </p>
            <ChevronRight aria-hidden="true" className="size-5 text-amber-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {pendingMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Awaiting verification
          </p>
        </article>

        <article className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Rejected KYC
            </p>
            <X aria-hidden="true" className="size-5 text-red-600" />
          </div>
          <p className="mt-3 text-2xl font-bold text-foreground">
            {rejectedMembers}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Rejected member KYC
          </p>
        </article>
      </section>

      <section
        aria-label="Search and filter members"
        className="rounded-xl border border-border bg-card p-4"
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, email or phone..."
              aria-label="Search members by name, email, or phone"
              className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </div>

          <select
            value={kycFilter}
            onChange={(event) =>
              setKycFilter(event.target.value as 'ALL' | KycStatus)
            }
            aria-label="Filter by KYC status"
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
            aria-label="Filter by province"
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
            aria-label="Filter by account role"
            className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
          >
            <option value="ALL">All account roles</option>
            <option value="MEMBER">Member</option>
            <option value="STAFF">Staff</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
      </section>

      <section
        aria-label="Member list"
        className="overflow-hidden rounded-xl border border-border bg-card"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="font-semibold text-foreground">Registered accounts</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {filteredMembers.length} result
              {filteredMembers.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        {filteredMembers.length === 0 ? (
          <div className="p-4">
            <AdminEmptyState
              title="No members found"
              description="Try changing your search or filters."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-border bg-secondary/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Member</th>
                  <th scope="col" className="px-5 py-3 font-medium">Province</th>
                  <th scope="col" className="px-5 py-3 font-medium">Role</th>
                  <th scope="col" className="px-5 py-3 font-medium">KYC status</th>
                  <th scope="col" className="px-5 py-3 font-medium">Joined</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">
                    Action
                  </th>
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
                        <MapPin aria-hidden="true" className="size-3.5" />
                        {member.province}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
                        {member.role}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <AdminStatusBadge status={member.kycStatus} />
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {member.memberSince}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(member)}
                        aria-label={`View details for ${member.fullName}`}
                        className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:bg-secondary"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-details-heading"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setSelected(null)}
        >
          <aside
            onClick={(event) => event.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto border-l border-border bg-card p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id="member-details-heading"
                  className="text-lg font-bold text-foreground"
                >
                  Member details
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review member information and KYC status.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close member details"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                {selected.fullName
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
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

            <section className="mt-7">
              <h3 className="text-sm font-semibold text-foreground">
                Contact information
              </h3>

              <dl className="mt-3 divide-y divide-border rounded-xl border border-border">
                <div className="p-3">
                  <dt className="text-xs text-muted-foreground">Email address</dt>
                  <dd className="mt-1 break-all text-sm font-medium text-foreground">
                    {selected.email}
                  </dd>
                </div>

                <div className="p-3">
                  <dt className="text-xs text-muted-foreground">Phone number</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {selected.phone}
                  </dd>
                </div>

                <div className="p-3">
                  <dt className="text-xs text-muted-foreground">Province</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {selected.province}
                  </dd>
                </div>

                <div className="p-3">
                  <dt className="text-xs text-muted-foreground">Account role</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {selected.role}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="mt-7">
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

                  <AdminStatusBadge status={selected.kycStatus} />
                </div>

                <label
                  htmlFor="member-kyc-status"
                  className="sr-only"
                >
                  Update KYC status
                </label>
                <select
                  id="member-kyc-status"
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
            </section>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-secondary"
              >
                Cancel
              </button>

              <button
                type="button"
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