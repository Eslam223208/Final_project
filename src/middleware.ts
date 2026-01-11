import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // Allow API routes, Next.js internal, and static files
  if (pathname.startsWith('/api') || pathname.startsWith('/_next') || pathname.startsWith('/favicon')) {
    return NextResponse.next();
  }

  // Public paths
  const publicPaths = ['/', '/login', '/register', '/forgotPasswords', '/resetPassword'];

  if (!token) {
    if (!publicPaths.includes(pathname) && !pathname.startsWith('/products') && !pathname.startsWith('/productdetails')) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}
