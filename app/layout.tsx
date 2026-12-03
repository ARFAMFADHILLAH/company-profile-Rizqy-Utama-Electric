import type { Metadata } from 'next'
import { Barlow, Inter } from 'next/font/google'
import './globals.css'
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider'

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
  title: 'Rizqy Utama Electric - Industrial Supply & Servis',
  description: 'Toko online industrial supply untuk MRO, alat safety, perkakas, alat ukur, AC, dan peralatan rumah tangga di Jakarta dan Bekasi.',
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
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
