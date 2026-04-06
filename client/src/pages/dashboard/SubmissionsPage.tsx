import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function SubmissionsPage() {
  useRequireAuth()
  return (
    <DashboardLayout>
      <div>
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">My Submissions</h2>
        <p className="mt-2 text-gray-500">Event and spotlight submissions tracker — coming soon.</p>
      </div>
    </DashboardLayout>
  )
}
