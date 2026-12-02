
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

      {/* Search and content list will be completed in Part 2 */}
    </div>
  )
}
