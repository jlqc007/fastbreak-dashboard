'use server'

import { createServerClientWrapper } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// Define the expected shape of parsed data
type CreateEventInput = {
  name: string
  sport: string
  date: string
  description?: string
  venues?: string[]
}

export async function createEvent(formData: FormData) {
  const supabase = createServerClientWrapper()

  const name = formData.get('name') as string
  const sport = formData.get('sport') as string
  const date = formData.get('date') as string
  const description = formData.get('description') as string | null
  const venuesRaw = formData.get('venues') as string | null

  const data: CreateEventInput = {
    name,
    sport,
    date,
    description: description || undefined,
    venues: venuesRaw
      ? venuesRaw
          .split(',')
          .map(v => v.trim())
          .filter(Boolean)
      : [],
  }

  const { error } = await supabase.from('events').insert([data])

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard') // Re-fetch updated events list
}
