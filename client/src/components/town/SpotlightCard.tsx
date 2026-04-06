import { ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@shared/utils'

interface SpotlightCardProps {
  spotlight: {
    id: number
    title: string
    body: string
    imageUrl: string | null
    ctaText: string | null
    ctaUrl: string | null
    publishAt: Date | null
  }
}

export function SpotlightCard({ spotlight }: SpotlightCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      {spotlight.imageUrl && (
        <div className="h-48 overflow-hidden bg-gray-100">
          <img
            src={spotlight.imageUrl}
            alt={spotlight.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="blue">Spotlight</Badge>
          {spotlight.publishAt && (
            <span className="text-xs text-gray-400">{formatDate(new Date(spotlight.publishAt))}</span>
          )}
        </div>

        <h3 className="font-serif text-xl font-semibold text-[var(--brand-navy)] leading-snug">
          {spotlight.title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-4">{spotlight.body}</p>

        {spotlight.ctaUrl && spotlight.ctaText && (
          <a href={spotlight.ctaUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-1.5">
              {spotlight.ctaText}
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
        )}
      </CardContent>
    </Card>
  )
}
