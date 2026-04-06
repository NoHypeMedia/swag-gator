import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function NewBusinessPage() {
  useRequireAuth()
  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Add New Business</h2>
        <p className="text-gray-500">Business creation form — coming soon.</p>
      </div>
    </DashboardLayout>
  )
}
