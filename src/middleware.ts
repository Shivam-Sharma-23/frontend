import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Simple check for access token in localStorage is handled client-side normally,
  // but for SSR pages, Next.js middleware can verify JWT cookies if implemented.
  // For this scaffold, we're returning next.
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*'],
}
