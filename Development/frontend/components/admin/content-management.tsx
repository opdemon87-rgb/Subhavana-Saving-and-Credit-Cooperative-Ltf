
'use client'

import { useMemo, useState } from 'react'
import { FileText, MapPin, Plus, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ContentSection = 'Notices' | 'News' | 'Rates' | 'Branches'

type ContentItem = {
  id: string
  title: string
  category: string
  detail: string
  status: 'Published' | 'Draft'
}

const initialContent: Record<ContentSection, ContentItem[]> = {
  Notices: [
    {
      id: 'notice-1',
      title: 'Annual General Meeting Notice',
      category: 'AGM',
      detail: 'Kartik 24, 2082 · Head Office, Maharajgunj',
      status: 'Published',
    },
    {
      id: 'notice-2',
      title: 'Updated Member Service Hours',
      category: 'Member update',
      detail: 'Sunday to Friday · 10:00 AM – 4:00 PM',
      status: 'Draft',
    },
  ],
  News: [
    {
      id: 'news-1',
      title: 'Community savings program launched',
      category: 'Community',
      detail: 'A sample news summary for the cooperative website.',
      status: 'Published',
    },
    {
      id: 'news-2',
      title: 'Member financial literacy session',
      category: 'Events',
      detail: 'A sample event story awaiting publication.',
      status: 'Draft',
    },
  ],
  Rates: [
    {
      id: 'rate-1',
      title: 'Regular Savings',
      category: 'Savings',
      detail: 'Sample rate: 8.5% p.a. · Minimum deposit Rs. 1,000',
      status: 'Published',
    },
    {
      id: 'rate-2',
      title: 'Agriculture Loan',
      category: 'Loan',
      detail: 'Sample rate: 12.5% p.a. · Confirm before publishing',
      status: 'Draft',
    },
  ],
  Branches: [
    {
      id: 'branch-1',
      title: 'Head Office — Maharajgunj',
      category: 'Bagmati',
      detail: 'Ganesh Basti, Ward 4 · 01-4371234',
      status: 'Published',
    },
    {
      id: 'branch-2',
      title: 'Lalitpur Branch',
      category: 'Bagmati',
      detail: 'Kumaripati, Ward 6 · 01-5267890',
      status: 'Published',
    },
  ],
}

const sections: ContentSection[] = [
  'Notices',
  'News',
  'Rates',
  'Branches',
]

export function ContentManagement() {
  const [content, setContent] = useState(initialContent)
  const [section, setSection] = useState<ContentSection>('Notices')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<ContentItem | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return content[section].filter((item) =>
      `${item.title} ${item.category} ${item.detail}`
        .toLowerCase()
        .includes(normalizedQuery),
    )
  }, [content, section, query])

  function openNewItem() {
    setEditing({
      id: `new-${Date.now()}`,
      title: '',
      category: '',
      detail: '',
      status: 'Draft',
    })

    setIsCreating(true)
  }

  function saveItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!editing) return

    setContent((current) => {
      const currentItems = current[section]

      const updatedItems = isCreating
        ? [editing, ...currentItems]
        : currentItems.map((item) =>
            item.id === editing.id ? editing : item,
          )

      return { ...current, [section]: updatedItems }
    })

    setEditing(null)
    setIsCreating(false)
  }

  return (
    <div>
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Website administration
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Content
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Preview and organize public website information.
          </p>
        </div>

        <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-amber-900">
          Preview only
        </span>
      </div>

      {/* Content section tabs */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Content type"
      >
        {sections.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={section === item}
            onClick={() => {
              setSection(item)
              setQuery('')
            }}
            className={cn(
              'rounded-lg px-4 py-2 text-sm font-semibold transition-colors',
              section === item
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Search and content list */}
      <section className="mt-5 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${section.toLowerCase()}...`}
              className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="button"
            onClick={openNewItem}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-emerald-900"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add {section.slice(0, -1)}
          </button>
        </div>

        {/* Empty search result */}
        {filteredItems.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No {section.toLowerCase()} match your search.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {filteredItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(item)
                    setIsCreating(false)
                  }}
                  className="flex w-full items-start gap-3 rounded-lg px-2 py-4 text-left hover:bg-secondary/50"
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    {section === 'Branches' ? (
                      <MapPin
                        aria-hidden="true"
                        className="size-4"
                      />
                    ) : (
                      <FileText
                        aria-hidden="true"
                        className="size-4"
                      />
                    )}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-foreground">
                        {item.title}
                      </span>

                      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                        {item.category}
                      </span>

                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                          item.status === 'Published'
                            ? 'bg-accent text-primary'
                            : 'bg-amber-50 text-amber-800',
                        )}
                      >
                        {item.status}
                      </span>
                    </span>

                    <span className="mt-1 block text-sm text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Content editor will be completed in Part 3 */}
    </div>
  )
}
