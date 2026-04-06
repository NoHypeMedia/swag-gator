import { type ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import { Inbox, BarChart3, Users, LogOut, Newspaper } from 'lucide-react'
import { cn } from '@/lib/utils'
import { trpc } from '@/lib/trpc'

const navItems = [
  { href: '/staff', label: 'Overview', icon: Newspaper, exact: true },
  { href: '/staff/queue', label: 'Review Queue', icon: Inbox },
  { href: '/staff/metrics', label: 'Metrics', icon: BarChart3 },
  { href: '/staff/crm', label: 'CRM', icon: Users },
]

interface StaffLayoutProps {
  children: ReactNode
}

export function StaffLayout({ children }: StaffLayoutProps) {
  const [location] = useLocation()
  const logout = trpc.auth.logout.useMutation({
    onSuccess: () => { window.location.href = '/login' },
  })

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-gray-200 bg-[var(--brand-navy)]">
        <div className="flex h-16 items-center border-b border-white/10 px-4">
          <Link href="/" className="font-serif text-lg font-bold text-white">
            Staff Portal
          </Link>
        </div>
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const active = item.exact ? location === item.href : location.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-white/20 text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white',
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="absolute bottom-4 left-0 w-56 px-3">
          <button
            onClick={() => logout.mutate()}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center border-b border-gray-200 px-6">
          <h1 className="font-serif text-xl font-semibold text-[var(--brand-navy)]">Staff Portal</h1>
        </header>
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
      </div>
    </div>
  )
}
