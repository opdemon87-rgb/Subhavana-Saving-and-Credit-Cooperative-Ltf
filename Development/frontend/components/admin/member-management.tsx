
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
    id: 'm-001',
    fullName: 'Asha Shrestha',
    email: 'asha@demo.coop.np',
    phone: '9800000103',
    province: 'Bagmati',
    role: 'MEMBER',
    kycStatus: 'VERIFIED',
    memberSince: '2080-03-12',
  },
  {
    id: 'm-002',
    fullName: 'Bikash Rai',
    email: 'bikash@demo.coop.np',
    phone: '9800000104',
    province: 'Koshi',
    role: 'MEMBER',
    kycStatus: 'PENDING',
    memberSince: '2082-01-08',
  },
  {
    id: 'm-003',
    fullName: 'Mina Thapa',
    email: 'mina@demo.coop.np',
    phone: '9800000105',
    province: 'Gandaki',
    role: 'MEMBER',
    kycStatus: 'REJECTED',
    memberSince: '2081-09-20',
  },
  {
    id: 'm-004',
    fullName: 'Ramesh Chaudhary',
    email: 'ramesh@demo.coop.np',
    phone: '9800000106',
    province: 'Lumbini',
    role: 'MEMBER',
    kycStatus: 'PENDING',
    memberSince: '2082-02-14',
  },
  {
    id: 'm-005',
    fullName: 'Sita Yadav',
    email: 'sita@demo.coop.np',
    phone: '9800000107',
    province: 'Madhesh',
    role: 'MEMBER',
    kycStatus: 'VERIFIED',
    memberSince: '2079-11-02',
  },
  {
    id: 'm-006',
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

  return (
    <div>
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Member services
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            Members
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Find member accounts and review their KYC status.
          </p>
        </div>

        <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-amber-900">
          Preview data
        </span>
      </div>

      {/* Member summary */}
      <section
        aria-label="Member summary"
        className="mt-8 grid gap-4 sm:grid-cols-3"
      >
        {[
          {
            label: 'Members shown',
            value: members.filter(
              (member) => member.role === 'MEMBER',
            ).length,
          },
          {
            label: 'KYC pending',
            value: members.filter(
              (member) =>
                member.role === 'MEMBER' &&
                member.kycStatus === 'PENDING',
            ).length,
          },
          {
            label: 'KYC verified',
            value: members.filter(
              (member) =>
                member.role === 'MEMBER' &&
                member.kycStatus === 'VERIFIED',
            ).length,
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-muted-foreground">
              {item.label}
            </p>

            <p className="mt-2 text-3xl font-bold tabular-nums text-foreground">
              {item.value}
            </p>
          </article>
        ))}
      </section>

      {/* Search and filters */}
      <section
        aria-label="Member filters"
        className="mt-6 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_170px_190px_150px]"
      >
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email or phone"
            aria-label="Search members"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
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
          <option value="ALL">All roles</option>
          <option value="MEMBER">Member</option>
          <option value="STAFF">Staff</option>
          <option value="ADMIN">Admin</option>
        </select>
      </section>

      {/* Member table */}
      <section
        aria-label="Member list"
        className="mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      >
        {filteredMembers.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center px-6 text-center">
            <Users
              aria-hidden="true"
              className="size-9 text-muted-foreground"
            />

            <h2 className="mt-4 font-semibold">
              No members found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-border bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Member
                  </th>

                  <th scope="col" className="px-5 py-3 font-semibold">
                    Province
                  </th>

                  <th scope="col" className="px-5 py-3 font-semibold">
                    Role
                  </th>

                  <th scope="col" className="px-5 py-3 font-semibold">
                    KYC status
                  </th>

                  <th scope="col" className="px-5 py-3 font-semibold">
                    Joined
                  </th>

                  <th scope="col" className="px-5 py-3 font-semibold">
                    <span className="sr-only">View details</span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="transition-colors hover:bg-secondary/40"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">
                        {member.fullName}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {member.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          aria-hidden="true"
                          className="size-3.5"
                        />
                        {member.province}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {member.role}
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
                        type="button"
                        onClick={() => setSelected(member)}
                        aria-label={`View ${member.fullName}`}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-primary"
                      >
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Member profile drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-detail-heading"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/40"
          onClick={() => setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-lg overflow-y-auto bg-background p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Drawer heading */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Member profile
                </p>

                <h2
                  id="member-detail-heading"
                  className="mt-2 text-xl font-bold"
                >
                  {selected.fullName}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close member details"
                className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            {/* Member identity card */}
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-accent/50 p-4">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {selected.fullName
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </span>

              <div>
                <p className="font-semibold">
                  {selected.fullName}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {selected.role} · Member since {selected.memberSince}
                </p>
              </div>
            </div>

            {/* Member contact information */}
            <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
              {[
                ['Email', selected.email],
                ['Phone', selected.phone],
                ['Province', selected.province],
                ['Account role', selected.role],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 px-4 py-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    {label}
                  </dt>

                  <dd className="text-right text-sm font-medium">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* KYC review */}
            <div className="mt-6 rounded-xl border border-border p-4">
              <div className="flex items-center gap-2">
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 text-primary"
                />

                <h3 className="text-sm font-semibold">
                  KYC review
                </h3>
              </div>

              <label
                htmlFor="member-kyc-status"
                className="mt-4 block text-sm text-muted-foreground"
              >
                Verification status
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
                className="mt-2 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              >
                <option value="PENDING">Pending</option>
                <option value="VERIFIED">Verified</option>
                <option value="REJECTED">Rejected</option>
              </select>

              <p className="mt-2 text-xs text-muted-foreground">
                Preview only. This does not update the member record.
              </p>
            </div>

            {/* Drawer actions will be completed in Part 6 */}
          </aside>
        </div>
      )}
    </div>
  )
}
