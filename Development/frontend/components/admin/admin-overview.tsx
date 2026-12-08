
'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, BadgeCheck, Headset, Users, Wallet } from 'lucide-react'
import { apiGet } from '@/lib/api-client'
import { AdminErrorState, AdminLoadingState } from '@/frontend/components/admin/admin-ui-states'

type Overview = {
  members: number
  pendingKyc: number
  loanApplications: number
  submittedLoanApplications: number
  supportRequests: number
  receivedSupportRequests: number
  activeLoans: number
  notices: number
}

const cards = [
  { title: 'Registered members', key: 'members' as const, description: 'Member accounts', href: '/admin/members', icon: Users },
  { title: 'Pending KYC', key: 'pendingKyc' as const, description: 'Awaiting verification', href: '/admin/members', icon: BadgeCheck },
  { title: 'Loan applications', key: 'loanApplications' as const, description: 'Submitted and reviewed', href: '/admin/loans', icon: Wallet },
  { title: 'Support requests', key: 'supportRequests' as const, description: 'All support tickets', href: '/admin/support', icon: Headset },
]

export function AdminOverview() {
  const [data, setData] = useState<Overview | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function loadOverview() {
    setError(null)
    setData(null)
    try {
      setData(await apiGet<Overview>('/api/admin/overview'))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the admin overview')
    }
  }

  useEffect(() => { void loadOverview() }, [])

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            Overview
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Live counts from the cooperative database.
          </p>
        </div>
      </div>

      {error && <div className="mt-6"><AdminErrorState message={error} onRetry={() => void loadOverview()} /></div>}
      {!data && !error && <div className="mt-6"><AdminLoadingState label="Loading admin overview" /></div>}
      <section
        aria-label="Overview statistics"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {cards.map(({ title, key, description, href, icon: Icon }) => (
            <article
              key={key}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <Link
                  href={href}
                  aria-label={`View ${title}`}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <p className="mt-5 text-sm font-medium text-muted-foreground">{title}</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-foreground">{data ? data[key].toLocaleString() : '—'}</p>
              <p className="mt-2 text-xs text-muted-foreground">{description}</p>
            </article>
        ))}
      </section>

      {data && (
        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Items requiring attention">
          <article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Submitted loan applications</p><p className="mt-2 text-2xl font-bold">{data.submittedLoanApplications}</p></article>
          <article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">New support requests</p><p className="mt-2 text-2xl font-bold">{data.receivedSupportRequests}</p></article>
          <article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Active loans</p><p className="mt-2 text-2xl font-bold">{data.activeLoans}</p></article>
          <article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Notices</p><p className="mt-2 text-2xl font-bold">{data.notices}</p></article>
        </section>
      )}
    </div>
  )
}
