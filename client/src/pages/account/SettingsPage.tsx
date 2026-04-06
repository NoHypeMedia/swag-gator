import { PublicLayout } from '@/components/layout/PublicLayout'
import { useRequireAuth } from '@/hooks/useRequireAuth'

export function SettingsPage() {
  useRequireAuth()
  return (
    <PublicLayout>
      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">Account Settings</h1>
        <p className="mt-3 text-gray-500">Profile and password management — coming soon.</p>
      </div>
    </PublicLayout>
  )
}
