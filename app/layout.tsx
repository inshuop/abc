import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Divine Astrology Chat',
  description: 'Connect with your spiritual guide',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="fixed top-0 w-full bg-astro-deep/90 backdrop-blur-sm border-b border-astro-gold/20 z-50">
          <div className="container mx-auto px-4 py-3 sm:py-4 flex justify-between items-center">
            <Link href="/" className="text-xl sm:text-2xl font-bold text-astro-gold flex items-center gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-astro-gold to-astro-orange rounded-lg flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
                D
              </div>
              <span className="hidden xs:inline">Divine Astrology</span>
              <span className="xs:hidden">Divine</span>
            </Link>
            <div className="flex gap-4 sm:gap-6 text-sm sm:text-base">
              <Link href="/" className="hover:text-astro-gold transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-astro-gold transition-colors">
                About
              </Link>
            </div>
          </div>
        </nav>
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  )
}
