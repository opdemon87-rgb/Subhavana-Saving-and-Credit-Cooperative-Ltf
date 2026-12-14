import Link from 'next/link'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="border-t bg-secondary/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Contact your cooperative branch for current product terms, rates,
            and member services.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link className="hover:text-primary" href="/member-support">Member support</Link>
          <Link className="hover:text-primary" href="/login">Member login</Link>
          <Link className="hover:text-primary" href="/register">Become a member</Link>
        </nav>
      </div>
    </footer>
  )
}
