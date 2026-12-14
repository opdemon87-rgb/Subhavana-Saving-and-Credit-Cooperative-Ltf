import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Subhavana home">
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
        S
      </span>
      <span className="leading-tight">
        <span className="block font-bold">Subhavana</span>
        <span className="block text-xs text-muted-foreground">
          Saving and Credit Cooperative
        </span>
      </span>
    </Link>
  )
}
