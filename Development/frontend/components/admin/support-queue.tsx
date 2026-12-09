
'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Headset, Search } from 'lucide-react'
import { apiGet, apiPatch, ApiError } from '@/lib/api-client'
import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
  AdminStatusBadge,
} from '@/frontend/components/admin/admin-ui-states'

type SupportStatus = 'RECEIVED' | 'IN_PROGRESS' | 'RESOLVED'

type SupportRequest = {
  id: string
  ticketNo: string
  anonymous: boolean
  fullName: string | null
  email: string | null
  phone: string | null
  category: string
  subject: string
  message: string
  status: SupportStatus
  createdAt: string
}

export function SupportQueue() {
  const [requests, setRequests] = useState<SupportRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | SupportStatus>('ALL')
  const [selected, setSelected] = useState<SupportRequest | null>(null)
  const [saving, setSaving] = useState(false)

  async function loadRequests() {
    setLoading(true)
    setError(null)

    try {
      setRequests(
        await apiGet<SupportRequest[]>('/api/admin/support'),
      )
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Could not load support requests',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadRequests()
  }, [])

  const filteredRequests = useMemo(() => {
    const search = query.trim().toLowerCase()

    return requests.filter((request) => {
      const matches = [
        request.ticketNo,
        request.fullName ?? '',
        request.subject,
      ].some((value) => value.toLowerCase().includes(search))

      return matches && (filter === 'ALL' || filter === request.status)
    })
  }, [requests, query, filter])

  async function updateStatus(status: 'IN_PROGRESS' | 'RESOLVED') {
    if (!selected) return

    setSaving(true)
    setError(null)

    try {
      const updated = await apiPatch<{
        id: string
        status: SupportStatus
      }>(
        `/api/admin/support/${encodeURIComponent(selected.id)}`,
        { status },
      )

      setRequests((current) =>
        current.map((item) =>
          item.id === updated.id
            ? { ...item, status: updated.status }
            : item,
        ),
      )

      setSelected((current) =>
        current
          ? { ...current, status: updated.status }
          : current,
      )
    } catch (cause) {
      setError(
        cause instanceof ApiError
          ? cause.message
          : 'Could not update support status',
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Member services
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Support inbox
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Support requests and workflow status from the database.
        </p>
      </header>

      {error && (
        <AdminErrorState
          message={error}
          onRetry={() => void loadRequests()}
        />
      )}

      <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ticket, name or subject"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value as 'ALL' | SupportStatus)
          }
          aria-label="Filter by status"
          className="h-10 rounded-lg border border-border bg-background px-3 text-sm sm:w-48"
        >
          <option value="ALL">All statuses</option>
          <option value="RECEIVED">Received</option>
          <option value="IN_PROGRESS">In progress</option>
          <option value="RESOLVED">Resolved</option>
        </select>
      </section>

      {loading ? (
        <AdminLoadingState label="Loading support requests" />
      ) : !error && filteredRequests.length === 0 ? (
        <AdminEmptyState
          title={
            requests.length === 0
              ? 'No support requests'
              : 'No requests match'
          }
          description={
            requests.length === 0
              ? 'New member requests will appear here.'
              : 'Try a different search or status filter.'
          }
        />
      ) : !error ? (
        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {filteredRequests.map((request) => (
              <li key={request.id}>
                <button
                  type="button"
                  onClick={() => setSelected(request)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-secondary/40"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Headset className="size-5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-primary">
                        {request.ticketNo}
                      </span>

                      <AdminStatusBadge status={request.status} />
                    </span>

                    <span className="mt-1 block truncate text-sm font-semibold">
                      {request.subject}
                    </span>

                    <span className="mt-1 block text-xs text-muted-foreground">
                      {request.anonymous
                        ? 'Anonymous'
                        : request.fullName || 'Member'}
                      {' · '}
                      {request.category}
                    </span>
                  </span>

                  <span className="hidden text-xs text-muted-foreground sm:block">
                    {new Date(request.createdAt).toLocaleString()}
                  </span>

                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-detail-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setSelected(null)}
        >
          <aside
            className="h-full w-full max-w-lg overflow-y-auto bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs font-semibold text-primary">
              {selected.ticketNo}
            </p>

            <h2
              id="support-detail-title"
              className="mt-2 text-xl font-bold"
            >
              {selected.subject}
            </h2>

            <dl className="mt-5 grid gap-3 rounded-xl border border-border p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Name</dt>
                <dd className="mt-1">
                  {selected.anonymous
                    ? 'Anonymous'
                    : selected.fullName || '—'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="mt-1 break-all">
                  {selected.email || '—'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Phone</dt>
                <dd className="mt-1">
                  {selected.phone || '—'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-muted-foreground">Received</dt>
                <dd className="mt-1">
                  {new Date(selected.createdAt).toLocaleString()}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-sm font-semibold">Message</p>

            <p className="mt-2 whitespace-pre-wrap rounded-xl border border-border p-4 text-sm leading-6 text-muted-foreground">
              {selected.message}
            </p>

            <p className="mt-5 text-sm">
              Current status: <AdminStatusBadge status={selected.status} />
            </p>

            <div className="mt-6 flex justify-end gap-3">
              {selected.status === 'RECEIVED' && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void updateStatus('IN_PROGRESS')}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Start working'}
                </button>
              )}

              {selected.status !== 'RESOLVED' && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void updateStatus('RESOLVED')}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Resolve request'}
                </button>
              )}

              {selected.status === 'RESOLVED' && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void updateStatus('IN_PROGRESS')}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving…' : 'Reopen'}
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
