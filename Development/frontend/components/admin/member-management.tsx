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