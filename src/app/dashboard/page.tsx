import { createServerClientWrapper } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Database } from '@/types/supabase'

type Event = Database['public']['Tables']['events']['Row']

export default async function DashboardPage() {
  const supabase = createServerClientWrapper()

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: true })

  const events = data as Event[] // ✅ force correct type

  if (error) {
    console.error('Error fetching events:', error.message)
  }

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {events?.map((event) => (
          <Card key={event.id}>
            <CardHeader>
              <CardTitle>{event.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-1">
                Sport: {event.sport || 'N/A'}
              </p>
              <p className="text-sm text-muted-foreground mb-1">
                Date: {event.date ? new Date(event.date).toLocaleDateString() : 'TBD'}
              </p>
              <p className="text-sm text-muted-foreground mb-1">
                Venues: {event.venues?.join(', ') || 'N/A'}
              </p>
              <p className="text-sm mt-2">{event.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
