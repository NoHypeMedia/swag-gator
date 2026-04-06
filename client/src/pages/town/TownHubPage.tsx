import { useParams, Link } from 'wouter'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { TownHero } from '@/components/town/TownHero'
import { EventCard } from '@/components/town/EventCard'
import { SpotlightCard } from '@/components/town/SpotlightCard'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { useMarket } from '@/hooks/useMarket'
import { trpc } from '@/lib/trpc'
import { Calendar, Star, ArrowRight, AlertCircle } from 'lucide-react'

export function TownHubPage() {
  const { state, town } = useParams<{ state: string; town: string }>()
  const { market, isLoading: marketLoading, notFound } = useMarket(state, town)

  const { data: events, isLoading: eventsLoading } = trpc.events.list.useQuery(
    { marketId: market?.id ?? 0, status: 'approved', limit: 5 },
    { enabled: !!market?.id },
  )

  const { data: spotlights, isLoading: spotlightsLoading } = trpc.spotlights.list.useQuery(
    { marketId: market?.id ?? 0, status: 'approved', limit: 3 },
    { enabled: !!market?.id },
  )

  if (marketLoading) {
    return (
      <PublicLayout>
        <div className="bg-[var(--brand-navy)] py-16">
          <div className="mx-auto max-w-7xl px-4 space-y-3">
            <Skeleton className="h-10 w-64 bg-white/20" />
            <Skeleton className="h-5 w-48 bg-white/10" />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-12 space-y-6">
          {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32" />)}
        </div>
      </PublicLayout>
    )
  }

  if (notFound) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <h1 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">Town not found</h1>
          <p className="mt-3 text-gray-500">
            We don't have a community page for <strong>{town}, {state?.toUpperCase()}</strong> yet.
          </p>
          <Link href="/" className="mt-6 inline-block">
            <Button variant="primary">Browse all communities</Button>
          </Link>
        </div>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <TownHero state={state} town={town} marketName={market!.name} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">

          {/* Main column */}
          <div className="lg:col-span-2 space-y-12">

            {/* Upcoming Events */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[var(--brand-blue)]" />
                  <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Upcoming Events</h2>
                </div>
                <Link
                  href={`/${state}/${town}/events`}
                  className="flex items-center gap-1 text-sm font-medium text-[var(--brand-blue)] hover:underline"
                >
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {eventsLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28" />)}
                </div>
              ) : !events?.length ? (
                <div className="rounded-lg border border-dashed border-gray-300 py-10 text-center">
                  <Calendar className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                  <p className="text-gray-500 text-sm font-medium">No upcoming events</p>
                  <Link href={`/${state}/${town}/submit-event`} className="mt-2 inline-block">
                    <Button variant="ghost" size="sm">Submit one →</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {events.map((ev) => (
                    <EventCard key={ev.id} event={ev} compact />
                  ))}
                  <Link href={`/${state}/${town}/events`}>
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      See all events
                    </Button>
                  </Link>
                </div>
              )}
            </section>

            {/* Recent Spotlights */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-[var(--brand-gold)]" />
                  <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Business Spotlights</h2>
                </div>
                <Link
                  href={`/${state}/${town}/spotlights`}
                  className="flex items-center gap-1 text-sm font-medium text-[var(--brand-blue)] hover:underline"
                >
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {spotlightsLoading ? (
                <div className="space-y-4">
                  {Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-48" />)}
                </div>
              ) : !spotlights?.length ? (
                <div className="rounded-lg border border-dashed border-gray-300 py-10 text-center">
                  <Star className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                  <p className="text-gray-500 text-sm font-medium">No spotlights yet</p>
                  <p className="text-xs text-gray-400 mt-1">Business spotlights will appear here.</p>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {spotlights.map((sp) => (
                    <SpotlightCard key={sp.id} spotlight={sp} />
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl bg-[var(--brand-mist)] p-5 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-[var(--brand-navy)]">Community Links</h3>
              <div className="space-y-2 text-sm">
                <Link href={`/${state}/${town}/events`} className="flex items-center gap-2 text-[var(--brand-blue)] hover:underline">
                  <Calendar className="h-4 w-4" /> Event Calendar
                </Link>
                <Link href={`/${state}/${town}/spotlights`} className="flex items-center gap-2 text-[var(--brand-blue)] hover:underline">
                  <Star className="h-4 w-4" /> Business Spotlights
                </Link>
                <Link href={`/${state}/${town}/submit-event`} className="flex items-center gap-2 text-[var(--brand-blue)] hover:underline">
                  <Calendar className="h-4 w-4" /> Submit an Event
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--brand-gold)] bg-white p-5 space-y-3">
              <h3 className="font-serif text-lg font-semibold text-[var(--brand-navy)]">Own a Business?</h3>
              <p className="text-sm text-gray-600">Reach locals in {market!.name} with a business spotlight or event listing.</p>
              <Link href="/business">
                <Button variant="gold" size="sm" className="w-full">Get Featured</Button>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </PublicLayout>
  )
}
