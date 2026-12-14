export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
}: {
  value: number
  decimals?: number
  prefix?: string
}) {
  return (
    <>
      {prefix}
      {value.toLocaleString('en-NP', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  )
}
