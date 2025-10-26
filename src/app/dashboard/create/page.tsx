'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createEvent } from '@/actions/events'

// 🧠 Define validation schema
const formSchema = z.object({
  name: z.string().min(1, 'Event name is required'),
  sport: z.string().min(1, 'Sport type is required'),
  date: z.string().min(1, 'Date is required'),
  description: z.string().optional(),
  venues: z.string().optional(), // comma-separated values
})

// 📘 Inferred TS type from Zod schema
type CreateEventFormValues = z.infer<typeof formSchema>

export default function CreateEventPage() {
  const router = useRouter()
  const form = useForm<CreateEventFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      sport: '',
      date: '',
      description: '',
      venues: '',
    },
  })

  const onSubmit = async (values: CreateEventFormValues) => {
    const formData = new FormData()
    for (const key in values) {
      const value = values[key as keyof typeof values]
      if (value !== undefined) {
        formData.append(key, value)
      }
    }

    await createEvent(formData)
    router.push('/dashboard')
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Create Event</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter event name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sport"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sport</FormLabel>
                <FormControl>
                  <Input placeholder="Basketball, Soccer..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Optional description..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="venues"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Venues</FormLabel>
                <FormControl>
                  <Input placeholder="Comma-separated venues..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Create Event</Button>
        </form>
      </Form>
    </div>
  )
}