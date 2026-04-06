import { AdminLayout } from '@/components/layout/AdminLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'
import { trpc } from '@/lib/trpc'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Link } from 'wouter'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export function AdminHomePage() {
  useRequireAuth('superadmin')
  const { data: publications, isLoading } = trpc.admin.listPublications.useQuery()

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Publications</h2>
          <Link href="/admin/publication/new">
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4" />
              New Publication
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publications?.map((pub) => (
              <Card key={pub.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{pub.name}</CardTitle>
                    <Badge variant={pub.isActive ? 'approved' : 'inactive'}>
                      {pub.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-gray-500 mb-3">{pub.state.toUpperCase()} · /{pub.slug}</p>
                  <Link href={`/admin/publication/${pub.id}`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
