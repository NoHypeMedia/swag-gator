import { Calendar, MapPin, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDate, formatDateShort } from '@shared/utils'

interface EventCardProps {
  event: {
    id: number
    title: string
    description: string | null
    startDate: Date
    endDate: Date | null
    location: string | null
    organizerName: string | null
    featured: boolean
  }
  compact?: boolean
}

export function EventCard({ event, compact }: EventCardProps) {
  const startDate = new Date(event.startDate)
  const endDate = event.endDate ? new Date(event.endDate) : null

  return (
    <Card className={`transition-shadow hover:shadow-md ${event.featured ? 'border-[var(--brand-gold)] ring-1 ring-[var(--brand-gold)]' : ''}`}>
      <CardHeader className={compact ? 'pb-2 pt-4 px-4' : ''}>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className={compact ? 'text-base' : 'text-lg'}>{event.title}</CardTitle>
          {event.featured && <Badge variant="gold">Featured</Badge>}
        </div>
      </CardHeader>
      <CardContent className={compact ? 'px-4 pb-4 space-y-1.5' : 'space-y-2'}>
        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
          <span>
            {compact ? formatDateShort(startDate) : formatDate(startDate)}
            {endDate && endDate.toDateString() !== startDate.toDateString() && (
              <span className="text-gray-400"> – {compact ? formatDateShort(endDate) : formatDate(endDate)}</span>
            )}
          </span>
        </div>

        {/* Location */}
        {event.location && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--brand-blue)]" />
            <span>{event.location}</span>
          </div>
        )}

        {/* Organizer */}
        {event.organizerName && !compact && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <User className="h-4 w-4 shrink-0" />
            <span>{event.organizerName}</span>
          </div>
        )}

        {/* Description */}
        {event.description && !compact && (
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">{event.description}</p>
        )}
      </CardContent>
    </Card>
  )
}
