import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function DashboardSubmitEventPage() {
  useRequireAuth()
  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Submit an Event</h2>
        <p className="mt-2 text-gray-500">Event submission form — coming soon.</p>
      </div>
    </DashboardLayout>
  )
}
