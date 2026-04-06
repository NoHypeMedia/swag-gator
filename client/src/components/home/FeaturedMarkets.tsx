import { Link } from 'wouter'
import { MapPin, ArrowRight } from 'lucide-react'
import { trpc } from '@/lib/trpc'
import { Skeleton } from '@/components/ui/skeleton'
import { titleCase } from '@shared/utils'

export function FeaturedMarkets() {
  const { data: markets, isLoading } = trpc.markets.list.useQuery({ activeOnly: true })

  return (
    <section className="py-16 bg-[var(--brand-mist)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">Our Communities</h2>
            <p className="mt-2 text-gray-500">Find your town and stay in the loop.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : !markets?.length ? (
          <div className="rounded-xl border border-dashed border-gray-300 py-16 text-center">
            <MapPin className="mx-auto h-10 w-10 text-gray-300 mb-3" />
            <p className="font-medium text-gray-500">No communities yet</p>
            <p className="mt-1 text-sm text-gray-400">New markets coming soon.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {markets.map((market) => (
              <Link
                key={market.id}
                href={`/${market.state}/${market.town}`}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-[var(--brand-blue)] hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-mist)]">
                  <MapPin className="h-5 w-5 text-[var(--brand-blue)]" />
                </div>
                <h3 className="font-serif font-bold text-[var(--brand-navy)] group-hover:text-[var(--brand-blue)] transition-colors">
                  {market.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {titleCase(market.town)}, {market.state.toUpperCase()}
                </p>
                <ArrowRight className="absolute bottom-5 right-5 h-4 w-4 text-gray-300 group-hover:text-[var(--brand-blue)] transition-colors" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
