import { type ReactNode } from 'react'
import { SiteHeader } from '@/components/nav/SiteHeader'
import { SiteFooter } from '@/components/nav/SiteFooter'

interface PublicLayoutProps {
  children: ReactNode
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
