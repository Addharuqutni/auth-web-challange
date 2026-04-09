import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Define public and protected routes
  const isPublicRoute = path === '/login' || path === '/';
  
  const token = request.cookies.get('auth-token')?.value;

  // Redirect to dashboard if logged in user tries to visit login page
  if (isPublicRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect to login if user tries to access protected route without token
  if (!isPublicRoute && !token && path.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/dashboard/:path*'],
};
