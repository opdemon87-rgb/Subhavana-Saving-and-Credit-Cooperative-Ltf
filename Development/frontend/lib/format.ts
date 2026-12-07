export function formatNPR(n: number, opts?: { compact?: boolean }): string {
  if (!Number.isFinite(n)) return '—'
  if (opts?.compact) {
    if (Math.abs(n) >= 1_00_00_000) return `Rs. ${(n / 1_00_00_000).toFixed(2)} Cr`
    if (Math.abs(n) >= 1_00_000) return `Rs. ${(n / 1_00_000).toFixed(2)} L`
    if (Math.abs(n) >= 1_000) return `Rs. ${(n / 1_000).toFixed(1)}K`
  }
  return `Rs. ${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}

export function formatNPRSigned(n: number): string {
  const sign = n < 0 ? '−' : '+'
  return `${sign} Rs. ${Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
}