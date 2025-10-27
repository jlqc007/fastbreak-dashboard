'use server'

import { createServerClientWrapper } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

type CreateEventInput = {
  name: string
  sport: string
  date: string
  description?: string
  venues: string[]
}

// CREATE EVENT FUNCTION
export async function createEvent(formData: FormData) {
  const data: CreateEventInput = {
    name: formData.get('name') as string,
    sport: formData.get('sport') as string,
    date: formData.get('date') as string,
    description: formData.get('description') as string,
    venues: [], // Default to empty array; can extend later
  }

  const supabase = createServerClientWrapper()

  const { error } = await supabase.from('events').insert([data])

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard') // Re-fetch updated events list
}

// DELETE EVENT FUNCTION
export async function deleteEvent(formData: FormData) {
  const id = formData.get('id') as string

  const supabase = createServerClientWrapper()

  const { error } = await supabase.from('events').delete().eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/dashboard') // Re-fetch updated events list
}
