import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { EventCard } from './EventCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { isAfter, isBefore, startOfDay, parseISO } from 'date-fns'

interface Event {
  id: number
  title: string
  description: string | null
  startDate: Date
  endDate: Date | null
  location: string | null
  organizerName: string | null
  organizerEmail: string | null
  featured: boolean
}

interface EventCalendarGridProps {
  events: Event[]
}

export function EventCalendarGrid({ events }: EventCalendarGridProps) {
  const [view, setView] = useState<'grid' | 'list'>('list')
  const [filterFrom, setFilterFrom] = useState('')
  const [filterTo, setFilterTo] = useState('')

  const filtered = events.filter((ev) => {
    const start = new Date(ev.startDate)
    if (filterFrom) {
      const from = startOfDay(parseISO(filterFrom))
      if (isBefore(start, from)) return false
    }
    if (filterTo) {
      const to = startOfDay(parseISO(filterTo))
      if (isAfter(start, to)) return false
    }
    return true
  })

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-end justify-between">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="space-y-1">
            <Label htmlFor="from-date" className="text-xs">From</Label>
            <Input
              id="from-date"
              type="date"
              className="h-9 w-40 text-sm"
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="to-date" className="text-xs">To</Label>
            <Input
              id="to-date"
              type="date"
              className="h-9 w-40 text-sm"
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
            />
          </div>
          {(filterFrom || filterTo) && (
            <div className="self-end">
              <Button variant="ghost" size="sm" onClick={() => { setFilterFrom(''); setFilterTo('') }}>
                Clear
              </Button>
            </div>
          )}
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 self-end sm:self-auto">
          <button
            onClick={() => setView('list')}
            className={`rounded p-1.5 ${view === 'list' ? 'bg-[var(--brand-mist)] text-[var(--brand-navy)]' : 'text-gray-400 hover:text-gray-600'}`}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView('grid')}
            className={`rounded p-1.5 ${view === 'grid' ? 'bg-[var(--brand-mist)] text-[var(--brand-navy)]' : 'text-gray-400 hover:text-gray-600'}`}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500">
        {filtered.length} {filtered.length === 1 ? 'event' : 'events'}
        {(filterFrom || filterTo) && ' matching filters'}
      </p>

      {/* Events */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 py-16 text-center">
          <p className="font-medium text-gray-500">No upcoming events</p>
          <p className="mt-1 text-sm text-gray-400">Check back soon or{' '}
            <span className="text-[var(--brand-blue)]">clear the date filter</span>.
          </p>
        </div>
      ) : (
        <div className={view === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
          {filtered.map((ev) => (
            <EventCard key={ev.id} event={ev} compact={view === 'grid'} />
          ))}
        </div>
      )}
    </div>
  )
}
