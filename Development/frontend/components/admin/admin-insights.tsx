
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

      {/* Notifications panel will be added in Part 2 */}
    </section>
  )
}
