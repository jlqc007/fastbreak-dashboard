import { createServerClientWrapper } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { deleteEvent } from '@/actions/events'

export default async function DashboardPage() {
  const supabase = createServerClientWrapper()
  const { data: events } = await supabase.from('events').select('*')

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Events</h1>
      <Link
        href="/dashboard/create"
        className="inline-block mb-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Create Event
      </Link>
      {events && events.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {events.map((event) => (
            <form
              key={event.id}
              action={deleteEvent}
              className="flex items-center gap-4"
            >
              <input type="hidden" name="id" value={event.id} />
              <Card className="flex-1 p-4">
                <h2 className="text-lg font-semibold">{event.name}</h2>
                <p className="text-sm text-gray-600">{event.description}</p>
                <p className="text-sm">{event.date}</p>
              </Card>
              <button
                type="submit"
                className="px-3 py-1 text-sm bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </form>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No events yet.</p>
      )}
    </div>
  )
}
