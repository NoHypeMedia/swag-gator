import { StaffLayout } from '@/components/layout/StaffLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function MetricsPage() {
  useRequireAuth('staff')
  return (
    <StaffLayout>
      <div>
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Metrics</h2>
        <p className="mt-2 text-gray-500">Publication analytics and engagement metrics — coming soon.</p>
      </div>
    </StaffLayout>
  )
}
