
'use client'

import { useMemo, useState } from 'react'
import {
  FileText,
  MapPin,
  Plus,
  Search,
  X,
  Trash2,
  Pencil,
} from 'lucide-react'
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

const addLabels: Record<ContentSection, string> = {
  Notices: 'Add Notice',
  News: 'Add News',
  Rates: 'Add Rate',
  Branches: 'Add Branch',
}

export function ContentManagement() {
  const [content, setContent] = useState(initialContent)
  const [section, setSection] = useState<ContentSection>('Notices')
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<ContentItem | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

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

  function closeEditor() {
    setEditing(null)
    setIsCreating(false)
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

      return {
        ...current,
        [section]: updatedItems,
      }
    })

    closeEditor()
  }

  function deleteItem() {
    if (!deleteTarget) return

    setContent((current) => ({
      ...current,
      [section]: current[section].filter(
        (item) => item.id !== deleteTarget,
      ),
    }))

    setDeleteTarget(null)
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
              setDeleteTarget(null)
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
            {addLabels[section]}
          </button>
        </div>

        {/* Content listing */}
        {filteredItems.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No {section.toLowerCase()} match your search.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {filteredItems.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-lg px-2 py-4 transition hover:bg-secondary/30"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  {section === 'Branches' ? (
                    <MapPin aria-hidden="true" className="size-4" />
                  ) : (
                    <FileText aria-hidden="true" className="size-4" />
                  )}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setEditing({ ...item })
                    setIsCreating(false)
                  }}
                  className="min-w-0 flex-1 text-left"
                >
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
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing({ ...item })
                      setIsCreating(false)
                    }}
                    aria-label={`Edit ${item.title}`}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="rounded-lg p-2 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Content editor drawer */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="content-editor-heading"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/40"
          onClick={closeEditor}
        >
          <aside
            className="h-full w-full max-w-lg overflow-y-auto bg-background p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {section}
                </p>

                <h2
                  id="content-editor-heading"
                  className="mt-2 text-xl font-bold"
                >
                  {isCreating ? 'Create item' : 'Edit item'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close editor"
                className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            {/* Preview notice */}
            <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="text-xs leading-relaxed text-amber-900">
                Preview mode: Changes are stored temporarily in the page
                state. They will not update the live website or database.
              </p>
            </div>

            {/* Editor form */}
            <form onSubmit={saveItem} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="content-title"
                  className="text-sm font-medium"
                >
                  Title
                </label>

                <input
                  id="content-title"
                  required
                  value={editing.title}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      title: event.target.value,
                    })
                  }
                  placeholder="Enter a title"
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="content-category"
                  className="text-sm font-medium"
                >
                  Category or province
                </label>

                <input
                  id="content-category"
                  required
                  value={editing.category}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      category: event.target.value,
                    })
                  }
                  placeholder="Enter a category"
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="content-detail"
                  className="text-sm font-medium"
                >
                  Details
                </label>

                <textarea
                  id="content-detail"
                  rows={5}
                  required
                  value={editing.detail}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      detail: event.target.value,
                    })
                  }
                  placeholder="Enter content details..."
                  className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="content-status"
                  className="text-sm font-medium"
                >
                  Visibility
                </label>

                <select
                  id="content-status"
                  value={editing.status}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      status: event.target.value as ContentItem['status'],
                    })
                  }
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>

              {/* Form actions */}
              <div className="flex justify-end gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-secondary"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-emerald-900"
                >
                  {isCreating ? 'Create item' : 'Save changes'}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}

      {/* Delete confirmation dialog */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-heading"
            className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex size-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 aria-hidden="true" className="size-5" />
            </div>

            <h2
              id="delete-heading"
              className="mt-4 text-lg font-bold text-foreground"
            >
              Delete content?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Are you sure you want to delete this item? This action
              will remove it from the current preview.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-secondary"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={deleteItem}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
