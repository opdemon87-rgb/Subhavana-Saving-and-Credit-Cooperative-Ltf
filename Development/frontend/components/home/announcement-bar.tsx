import Link from 'next/link'

export function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2 text-center text-sm text-primary-foreground">
      Need help with a member service?{' '}
      <Link href="/member-support" className="font-semibold underline underline-offset-2">
        Contact member support
      </Link>
    </div>
  )
}
