// src/types/supabase.ts
export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      events: {
        Row: {
          id: string
          name: string
          sport: string | null
          description: string | null
          date: string | null
          venues: string[] | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          sport?: string | null
          description?: string | null
          date?: string | null
          venues?: string[] | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          sport?: string | null
          description?: string | null
          date?: string | null
          venues?: string[] | null
          created_at?: string | null
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}
