import { useParams } from 'wouter'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { useMarket } from '@/hooks/useMarket'
import { titleCase } from '@shared/utils'

export function TownSubmitEventPage() {
  const { state, town } = useParams<{ state: string; town: string }>()
  const { market, isLoading, notFound } = useMarket(state, town)

  if (isLoading) return <PublicLayout><div className="mx-auto max-w-2xl px-4 py-16">Loading…</div></PublicLayout>
  if (notFound) return <PublicLayout><div className="mx-auto max-w-2xl px-4 py-16 text-red-600">Town not found.</div></PublicLayout>

  return (
    <PublicLayout>
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">
          Submit an Event — {titleCase(market!.town)}, {market!.state.toUpperCase()}
        </h1>
        <p className="mt-4 text-gray-600">Public event submission form — coming soon.</p>
      </div>
    </PublicLayout>
  )
}
