import { useParams, Link } from 'wouter'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { TownHero } from '@/components/town/TownHero'
import { EventCalendarGrid } from '@/components/town/EventCalendarGrid'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { useMarket } from '@/hooks/useMarket'
import { trpc } from '@/lib/trpc'
import { AlertCircle, Calendar } from 'lucide-react'
import { titleCase } from '@shared/utils'

export function EventsPage() {
  const { state, town } = useParams<{ state: string; town: string }>()
  const { market, isLoading: marketLoading, notFound } = useMarket(state, town)

  const { data: events, isLoading: eventsLoading } = trpc.events.list.useQuery(
    { marketId: market?.id ?? 0, status: 'approved', limit: 100, upcomingOnly: false },
    { enabled: !!market?.id },
  )

  if (marketLoading) {
    return (
      <PublicLayout>
        <div className="bg-[var(--brand-navy)] py-16">
          <div className="mx-auto max-w-7xl px-4 space-y-3">
            <Skeleton className="h-10 w-64 bg-white/20" />
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 py-12 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-28" />)}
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
            We don't have a community page for <strong>{town}, {state?.toUpperCase()}</strong>.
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

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Page header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-6 w-6 text-[var(--brand-blue)]" />
            <h2 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">
              Events in {titleCase(town)}
            </h2>
          </div>
          <Link href={`/${state}/${town}/submit-event`}>
            <Button variant="gold" size="sm">Submit an Event</Button>
          </Link>
        </div>

        {eventsLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-28" />)}
          </div>
        ) : (
          <EventCalendarGrid events={(events ?? []).map(ev => ({
            ...ev,
            startDate: new Date(ev.startDate),
            endDate: ev.endDate ? new Date(ev.endDate) : null,
          }))} />
        )}
      </div>
    </PublicLayout>
  )
}
