import type { Metadata } from 'next'
import { Barlow, Inter } from 'next/font/google'
import './globals.css'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Rizqy Utama Electric - Panel, Instalasi & Alat Listrik',
  description: 'Kontraktor panel listrik, instalasi, maintenance, dan supplier alat listrik untuk kebutuhan industri dan komersial di Jakarta dan Bekasi.',
  icons: {
    icon: '/logo/circle-logo-rizqyutama.png',
    shortcut: '/logo/circle-logo-rizqyutama.png',
    apple: '/logo/circle-logo-rizqyutama.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${barlow.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
