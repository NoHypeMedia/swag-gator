import { Link } from 'wouter'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Button } from '@/components/ui/button'

export function BusinessLandingPage() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 text-center">
        <h1 className="font-serif text-4xl font-bold text-[var(--brand-navy)]">Grow with LocalTownNews</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
          Reach your community through hyper-local newsletters trusted by residents.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/business/register">
            <Button variant="gold" size="lg">Register Your Business</Button>
          </Link>
          <Link href="/business/advertise">
            <Button variant="outline" size="lg">Advertising Options</Button>
          </Link>
        </div>
      </div>
    </PublicLayout>
  )
}
