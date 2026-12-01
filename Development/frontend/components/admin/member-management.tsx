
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

      <section
        aria-label="Member summary"
        className="mt-8 grid gap-4 sm:grid-cols-3"
      >
        {[
          {
            label: 'Members shown',
            value: members.filter((member) => member.role === 'MEMBER').length,
          },
          {
            label: 'KYC pending',
            value: members.filter(
              (member) =>
                member.role === 'MEMBER' && member.kycStatus === 'PENDING',
            ).length,
          },
          {
            label: 'KYC verified',
            value: members.filter(
              (member) =>
                member.role === 'MEMBER' && member.kycStatus === 'VERIFIED',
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
    </div>
  )
}
