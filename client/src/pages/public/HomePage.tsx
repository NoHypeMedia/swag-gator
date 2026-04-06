import { PublicLayout } from '@/components/layout/PublicLayout'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedMarkets } from '@/components/home/FeaturedMarkets'
import { NewsletterSignup } from '@/components/home/NewsletterSignup'
import { Link } from 'wouter'
import { Newspaper, Users, Star } from 'lucide-react'

const valueProps = [
  {
    icon: Newspaper,
    title: 'Real Local News',
    description: 'Curated, community-focused coverage of events, businesses, and stories that matter to your town.',
  },
  {
    icon: Users,
    title: 'Built for Community',
    description: 'Connect residents with local businesses, submit events, and discover what's happening nearby.',
  },
  {
    icon: Star,
    title: 'Business Spotlights',
    description: 'Showcase your business to engaged local readers who actively support their community.',
  },
]

export function HomePage() {
  return (
    <PublicLayout>
      <HeroSection />

      {/* Value props */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            {valueProps.map((vp) => (
              <div key={vp.title} className="text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand-mist)]">
                  <vp.icon className="h-6 w-6 text-[var(--brand-blue)]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[var(--brand-navy)]">{vp.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{vp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedMarkets />

      {/* Business CTA strip */}
      <section className="py-14 bg-[var(--brand-navy)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">Own a local business?</h2>
            <p className="mt-1 text-white/70 text-sm">Get in front of your community with a featured spotlight or event listing.</p>
          </div>
          <Link
            href="/business"
            className="shrink-0 rounded-lg bg-[var(--brand-gold)] px-6 py-3 font-semibold text-[var(--brand-navy)] hover:bg-[oklch(70%_0.14_75)] transition-colors"
          >
            Learn More →
          </Link>
        </div>
      </section>

      <NewsletterSignup />
    </PublicLayout>
  )
}
