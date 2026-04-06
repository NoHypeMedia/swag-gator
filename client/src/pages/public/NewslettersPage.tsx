import { PublicLayout } from '@/components/layout/PublicLayout'

export function NewslettersPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="font-serif text-4xl font-bold text-[var(--brand-navy)]">Newsletters</h1>
        <p className="mt-4 text-gray-600">Browse all LocalTownNews newsletters — coming soon.</p>
      </div>
    </PublicLayout>
  )
}
