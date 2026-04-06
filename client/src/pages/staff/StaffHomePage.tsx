import { StaffLayout } from '@/components/layout/StaffLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function StaffHomePage() {
  useRequireAuth('staff')
  return (
    <StaffLayout>
      <div>
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Staff Overview</h2>
        <p className="mt-2 text-gray-500">Staff dashboard metrics and quick links — coming soon.</p>
      </div>
    </StaffLayout>
  )
}
