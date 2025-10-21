import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'URL to Markdown Scraper',
  description: 'Scrape website content as markdown using Apify',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
