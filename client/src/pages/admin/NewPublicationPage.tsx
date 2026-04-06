import { AdminLayout } from '@/components/layout/AdminLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function NewPublicationPage() {
  useRequireAuth('superadmin')
  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">New Publication</h2>
        <p className="mt-2 text-gray-500">New market/publication form — coming soon.</p>
      </div>
    </AdminLayout>
  )
}
