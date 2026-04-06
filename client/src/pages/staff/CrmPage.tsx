import { StaffLayout } from '@/components/layout/StaffLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function CrmPage() {
  useRequireAuth('staff')
  return (
    <StaffLayout>
      <div>
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">CRM</h2>
        <p className="mt-2 text-gray-500">Business contact management — coming soon.</p>
      </div>
    </StaffLayout>
  )
}
