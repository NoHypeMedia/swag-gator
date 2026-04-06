import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useAuth } from '@/hooks/useAuth'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import { trpc } from '@/lib/trpc'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'wouter'
import { Button } from '@/components/ui/button'
import { Building2, Plus } from 'lucide-react'

export function DashboardHomePage() {
  useRequireAuth()
  const { user } = useAuth()
  const { data: overview, isLoading } = trpc.dashboard.overview.useQuery()

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">
            Welcome back{user ? `, ${user.email.split('@')[0]}` : ''}
          </h2>
          <p className="mt-1 text-sm text-gray-500">Manage your businesses and submissions.</p>
        </div>

        {isLoading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-[var(--brand-navy)]">My Businesses</h3>
              <Link href="/dashboard/business/new">
                <Button variant="primary" size="sm">
                  <Plus className="h-4 w-4" />
                  Add Business
                </Button>
              </Link>
            </div>

            {!overview?.businesses.length ? (
              <Card>
                <CardContent className="flex flex-col items-center py-12 text-center">
                  <Building2 className="h-10 w-10 text-gray-300 mb-3" />
                  <p className="font-medium text-gray-600">No businesses yet</p>
                  <p className="mt-1 text-sm text-gray-400">Add your first business to get started.</p>
                  <Link href="/dashboard/business/new" className="mt-4">
                    <Button variant="primary" size="sm">Add Business</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {overview.businesses.map((b) => (
                  <Card key={b.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{b.name}</CardTitle>
                        <Badge variant={b.status as 'pending' | 'active' | 'inactive'}>{b.status}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Link href={`/dashboard/business/${b.id}`}>
                        <Button variant="outline" size="sm">Manage</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
