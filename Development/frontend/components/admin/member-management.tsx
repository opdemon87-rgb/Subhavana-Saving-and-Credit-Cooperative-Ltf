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
      {/* Member management UI will be added in Parts 3–6 */}
    </div>
  )
}