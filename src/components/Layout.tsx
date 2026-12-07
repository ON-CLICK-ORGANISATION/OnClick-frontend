import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import CookieConsent from './CookieConsent'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer />
      <CookieConsent />
    </div>
  )
}
