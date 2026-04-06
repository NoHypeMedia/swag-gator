import { type ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import { LayoutDashboard, Building2, CalendarPlus, Star, FileText, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { trpc } from '@/lib/trpc'

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/business/new', label: 'Add Business', icon: Building2 },
  { href: '/dashboard/submit-event', label: 'Submit Event', icon: CalendarPlus },
  { href: '/dashboard/submit-spotlight', label: 'Submit Spotlight', icon: Star },
  { href: '/dashboard/submissions', label: 'My Submissions', icon: FileText },
]

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [location] = useLocation()
  const logout = trpc.auth.logout.useMutation({
    onSuccess: () => { window.location.href = '/login' },
  })

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-gray-200 bg-[var(--brand-mist)]">
        <div className="flex h-16 items-center border-b border-gray-200 px-4">
          <Link href="/" className="font-serif text-lg font-bold text-[var(--brand-navy)]">
            LocalTownNews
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
                    ? 'bg-[var(--brand-navy)] text-white'
                    : 'text-gray-600 hover:bg-white hover:text-[var(--brand-navy)]',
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
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-500 hover:bg-white hover:text-red-600 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center border-b border-gray-200 px-6">
          <h1 className="font-serif text-xl font-semibold text-[var(--brand-navy)]">Business Dashboard</h1>
        </header>
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
      </div>
    </div>
  )
}
