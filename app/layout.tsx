import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'ShipFast UI Kit', description: 'Production-ready React UI components' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
