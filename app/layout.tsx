import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Soma - Longitudinal Diagnostic Co-Pilot',
  description: 'A privacy-first, continuously learning clinical reasoning companion for patients and clinicians.',
  keywords: ['medical', 'diagnostic', 'health', 'clinical', 'longitudinal health'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-secondary-900">
        {children}
      </body>
    </html>
  )
}
