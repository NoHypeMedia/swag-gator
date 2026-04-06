import { trpc } from '@/lib/trpc'

export function useMarket(state: string, town: string) {
  const { data: market, isLoading, error } = trpc.markets.getByStateAndTown.useQuery(
    { state, town },
    {
      retry: false,
      staleTime: 10 * 60 * 1000, // 10 minutes
    },
  )

  return {
    market: market ?? null,
    isLoading,
    notFound: !isLoading && !market,
  }
}
