import { useParams } from 'wouter'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function PublicationDetailPage() {
  useRequireAuth('superadmin')
  const { id } = useParams<{ id: string }>()
  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Publication #{id}</h2>
        <p className="mt-2 text-gray-500">Publication detail and edit form — coming soon.</p>
      </div>
    </AdminLayout>
  )
}
