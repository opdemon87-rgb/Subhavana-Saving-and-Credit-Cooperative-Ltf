import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../frontend/styles/globals.css'

export const metadata: Metadata = {
  title: 'Subhavana Saving and Credit Cooperative',
  description:
    'Information and member services for Subhavana Saving and Credit Cooperative.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
