import { trpc } from '@/lib/trpc'

export function useAuth() {
  const { data: user, isLoading, error } = trpc.auth.me.useQuery(undefined, {
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  return {
    user: user ?? null,
    isLoading,
    isAuthenticated: !!user,
    role: user?.role ?? null,
    isStaff: user?.role === 'staff' || user?.role === 'superadmin',
    isSuperAdmin: user?.role === 'superadmin',
    isBusiness: user?.role === 'business',
  }
}
