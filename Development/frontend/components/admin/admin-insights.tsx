
'use client'

import { useState } from 'react'
import { Activity, Bell, Check, X } from 'lucide-react'

const chartData = [
  { month: 'Jun', value: 38 },
  { month: 'Jul', value: 52 },
  { month: 'Aug', value: 44 },
  { month: 'Sep', value: 67 },
  { month: 'Oct', value: 58 },
  { month: 'Nov', value: 82 },
]

const initialNotifications = [
  {
    id: 'n1',
    title: 'Loan application needs review',
    time: '12 minutes ago',
  },
  {
    id: 'n2',
    title: 'New support request received',
    time: '38 minutes ago',
  },
  {
    id: 'n3',
    title: 'KYC documents submitted',
    time: '1 hour ago',
  },
]

export function AdminInsights() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)

  function dismiss(id: string) {
    setNotifications((current) =>
      current.filter((item) => item.id !== id)
    )
  }

  return (
    <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)]">
      {/* Monthly Activity */}
      <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Activity
                aria-hidden="true"
                className="size-5 text-primary"
              />
              <h2 className="font-semibold">Monthly activity</h2>
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              Example submissions · preview data only
            </p>
          </div>

          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
            Last 6 months
          </span>
        </div>

        {/* Activity Chart */}
        <div
          role="img"
          aria-label="Sample monthly activity chart for June through November"
          className="mt-6 flex h-48 items-end justify-around gap-3 border-b border-l border-border px-3"
        >
          {chartData.map((point) => (
            <div
              key={point.month}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <div
                className="w-full max-w-12 rounded-t-md bg-primary/80 transition-colors hover:bg-primary"
                style={{ height: `${point.value}%` }}
                title={`${point.month}: ${point.value} sample submissions`}
              />

              <span className="mb-2 text-xs text-muted-foreground">
                {point.month}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Replace these sample values with aggregated database data when
          connecting the admin API.
        </p>
      </article>

      {/* Notifications */}
      <article className="relative rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Bell
                aria-hidden="true"
                className="size-5 text-primary"
              />

              <h2 className="font-semibold">Notifications</h2>

              {notifications.length > 0 && (
                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs font-bold text-amber-900">
                  {notifications.length}
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              Sample items needing attention
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-secondary"
          >
            {open ? 'Close' : 'View'}
          </button>
        </div>

        {/* Notification List */}
        {open && (
          <ul className="mt-4 divide-y divide-border">
            {notifications.length === 0 ? (
              <li className="py-6 text-center text-sm text-muted-foreground">
                You’re all caught up.
              </li>
            ) : (
              notifications.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 py-3"
                >
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-gold" />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.time}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => dismiss(item.id)}
                    aria-label={`Dismiss ${item.title}`}
                    className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <X
                      aria-hidden="true"
                      className="size-4"
                    />
                  </button>
                </li>
              ))
            )}
          </ul>
        )}

        {/* Quick Check */}
        {!open && (
          <div className="mt-5 rounded-xl bg-secondary/60 p-4">
            <p className="text-sm font-semibold">
              Quick check
            </p>

            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Review pending KYC, new loan applications, and support
              tickets from your dashboard queues.
            </p>
          </div>
        )}

        {/* Preview Information */}
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Check
            aria-hidden="true"
            className="size-3.5"
          />
          Dismissed items return when the page reloads (preview only).
        </p>
      </article>
    </section>
  )
}
