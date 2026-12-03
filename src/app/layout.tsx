import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import Link from 'next/link'
import { ChefHat } from 'lucide-react'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })

export const metadata: Metadata = {
  title: { default: 'VaCuisiner — on mange quoi ce soir ?', template: '%s — VaCuisiner' },
  description: 'Trouve des recettes du monde avec ce que tu as, ou la liste de courses chiffrée du plat dont tu as envie.',
}
export const viewport: Viewport = { themeColor: '#fbf6ec' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur">
          <nav className="mx-auto flex h-14 max-w-6xl items-center gap-5 px-4 text-sm font-medium">
            <Link href="/" className="mr-auto flex items-center gap-2 font-display text-xl font-semibold">
              <ChefHat className="size-6 text-tomato" aria-hidden /> VaCuisiner
            </Link>
            <Link href="/frigo" className="py-2 hover:text-tomato">Mon frigo</Link>
            <Link href="/plat" className="py-2 hover:text-tomato">Un plat</Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mt-16 border-t border-line px-4 py-8 text-center text-xs leading-relaxed text-muted">
          Les prix sont des estimations (décembre 2026), sauf mention « relevé ». Photos : Wikimedia Commons et sources indiquées sur chaque fiche.
          <br />Relevés de prix : Open Prices (Open Food Facts, licence ODbL).
        </footer>
      </body>
    </html>
  )
}
