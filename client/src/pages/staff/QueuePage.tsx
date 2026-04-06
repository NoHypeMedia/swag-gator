import { StaffLayout } from '@/components/layout/StaffLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function QueuePage() {
  useRequireAuth('staff')
  return (
    <StaffLayout>
      <div>
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Review Queue</h2>
        <p className="mt-2 text-gray-500">Pending events and spotlights awaiting review — coming soon.</p>
      </div>
    </StaffLayout>
  )
}
