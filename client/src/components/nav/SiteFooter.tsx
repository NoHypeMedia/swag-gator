import { Link } from 'wouter'
import { Newspaper } from 'lucide-react'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-[var(--brand-navy)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-serif text-xl font-bold">
              <Newspaper className="h-5 w-5 text-[var(--brand-gold)]" />
              LocalTownNews
            </div>
            <p className="mt-3 text-sm text-white/70 max-w-sm">
              Hyper-local newsletters and community news. Trusted reporting for your town, every week.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--brand-gold)]">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link href="/newsletters" className="hover:text-white transition-colors">Newsletters</Link></li>
              <li><Link href="/business" className="hover:text-white transition-colors">For Businesses</Link></li>
              <li><Link href="/business/advertise" className="hover:text-white transition-colors">Advertise</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--brand-gold)]">Account</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li><Link href="/login" className="hover:text-white transition-colors">Sign in</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Register</Link></li>
              <li><Link href="/business/register" className="hover:text-white transition-colors">Business Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {currentYear} LocalTownNews. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
