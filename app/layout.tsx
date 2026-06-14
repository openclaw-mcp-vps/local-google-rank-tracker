import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Local Google Rank Tracker — Track Local Rankings Across Zip Codes',
  description: 'Monitor your business rankings in Google Maps and local search across different zip codes with daily tracking and competitor analysis.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="685c80f1-bb68-42be-9cf3-614fb0d62635"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
