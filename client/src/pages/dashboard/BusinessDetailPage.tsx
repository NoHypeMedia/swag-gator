import { useParams } from 'wouter'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function BusinessDetailPage() {
  useRequireAuth()
  const { id } = useParams<{ id: string }>()
  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Business #{id}</h2>
        <p className="mt-2 text-gray-500">Business detail and edit form — coming soon.</p>
      </div>
    </DashboardLayout>
  )
}
