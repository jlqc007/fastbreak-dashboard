// src/app/dashboard/page.tsx

import { createServerClientWrapper } from '@/lib/supabase/server'
import type { Database } from '@/types/supabase'
import { Card } from '@/components/ui/card'

export default async function DashboardPage() {
  const supabase = createServerClientWrapper()

  const { data: events, error } = await supabase.from('events').select('*')

  if (error) {
    console.error('Error fetching events:', error.message)
    return <div className="text-red-500">Failed to load events.</div>
  }

  if (!events || events.length === 0) {
    return <div className="text-gray-500">No events yet.</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {events.map((event) => (
        <Card key={event.id} className="p-4 shadow-md">
          <h2 className="text-xl font-semibold">{event.name}</h2>
          <p className="text-sm text-gray-600">{event.sport}</p>
          <p className="text-sm">{event.description}</p>
          <p className="text-xs text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
        </Card>
      ))}
    </div>
  )
}
