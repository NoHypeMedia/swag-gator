import { Link } from 'wouter'
import { MapPin, ChevronRight } from 'lucide-react'
import { titleCase } from '@shared/utils'

interface TownHeroProps {
  state: string
  town: string
  marketName: string
}

export function TownHero({ state, town, marketName }: TownHeroProps) {
  const displayTown = titleCase(town)
  const displayState = state.toUpperCase()

  return (
    <div className="bg-[var(--brand-navy)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-white/50 mb-4">
          <Link href="/" className="hover:text-white/80">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/70">{displayState}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white">{displayTown}</span>
        </nav>

        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-gold)]">
            <MapPin className="h-5 w-5 text-[var(--brand-navy)]" />
          </div>
          <div>
            <h1 className="font-serif text-4xl font-bold sm:text-5xl">
              {marketName || `${displayTown}, ${displayState}`}
            </h1>
            <p className="mt-2 text-white/70 text-sm sm:text-base">
              {displayTown}, {displayState} · Community News &amp; Events
            </p>
          </div>
        </div>

        {/* Quick nav */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { label: 'Events', href: `/${state}/${town}/events` },
            { label: 'Spotlights', href: `/${state}/${town}/spotlights` },
            { label: 'Submit Event', href: `/${state}/${town}/submit-event` },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-white/30 px-4 py-1.5 text-sm text-white/80 hover:border-white hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
