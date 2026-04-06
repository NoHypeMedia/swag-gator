import { useState } from 'react'
import { useLocation } from 'wouter'
import { Search, Newspaper } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function HeroSection() {
  const [query, setQuery] = useState('')
  const [, setLocation] = useLocation()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    // Basic town search: try parsing "town, state" or "town state"
    const parts = query.trim().replace(/,\s*/g, ' ').split(/\s+/)
    if (parts.length >= 2) {
      const state = parts[parts.length - 1].toLowerCase()
      const town = parts.slice(0, -1).join('-').toLowerCase()
      setLocation(`/${state}/${town}`)
    }
  }

  return (
    <section className="relative overflow-hidden bg-[var(--brand-navy)] py-20 sm:py-28">
      {/* Decorative background stripes */}
      <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden>
        <div className="absolute left-0 top-0 h-px w-full bg-white" style={{ top: '33%' }} />
        <div className="absolute left-0 top-0 h-px w-full bg-white" style={{ top: '66%' }} />
        <div className="absolute inset-y-0 left-1/4 w-px bg-white" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        {/* Flag */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold)]/50 bg-[var(--brand-gold)]/10 px-4 py-1.5">
          <Newspaper className="h-4 w-4 text-[var(--brand-gold)]" />
          <span className="text-sm font-medium text-[var(--brand-gold)]">Hyper-local. Trusted. Yours.</span>
        </div>

        <h1 className="font-serif text-5xl font-bold text-white leading-tight sm:text-6xl lg:text-7xl">
          Your Town.<br />
          <span className="text-[var(--brand-gold)]">Your News.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
          LocalTownNews delivers community-first newsletters that keep residents informed about what's happening right in their backyard.
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="mt-10 flex gap-2 max-w-md mx-auto">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Enter your town, state (e.g. Springfield OH)"
              className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:border-white focus-visible:ring-0 h-12 text-base"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button type="submit" variant="gold" size="lg" className="shrink-0">
            Find
          </Button>
        </form>
      </div>
    </section>
  )
}
