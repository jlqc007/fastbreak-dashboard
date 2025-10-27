// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import type { Database } from '@/types/supabase'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()

  // Create Supabase client with the request/response context
  const supabase = createMiddlewareClient<Database>({ req, res })

  // Get current session
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protect routes that start with /dashboard
  if (!session && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return res
}

export const config = {
  matcher: ['/dashboard/:path*'], // Add more protected paths if needed
}
