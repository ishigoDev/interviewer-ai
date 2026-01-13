import { withAuth, NextRequestWithAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  // `withAuth` augments your `Request` with the user's token.
  function middleware(req: NextRequestWithAuth) {
    const requestHeaders = new Headers(req.headers);
    if (req.nextauth.token) {
      requestHeaders.set('x-user-id', req.nextauth.token.id as string);
    }

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/resume-upload/:path*',
    '/api/upload',
    '/api/chat',
  ],
};
