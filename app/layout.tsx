import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TPSG — The People Shall Govern',
  description: 'A citizen-led civic platform for shared priorities, practical participation and public accountability in South Africa.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f6f4ed] text-[#1d3026] antialiased">{children}</body>
    </html>
  )
}
