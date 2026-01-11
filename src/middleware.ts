import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function middleware(req: NextRequest){
    const token = await getToken({req});
    const { pathname } = req.nextUrl;
    
    // Allow access to home, login, register, and public pages
    const publicPaths = ['/', '/login', '/register', '/forgotPasswords', '/resetPassword'];
    
    // If user is not authenticated and trying to access protected pages
    if (!token) {
        // If trying to access protected pages, redirect to login
        if (!publicPaths.includes(pathname) && !pathname.startsWith('/api')) {
            // Allow products page but it will handle auth in component
            if (pathname.startsWith('/products') || pathname.startsWith('/productdetails')) {
                return NextResponse.next();
            }
            // For other protected pages, redirect to login
            if (!pathname.startsWith('/_next') && !pathname.startsWith('/favicon')) {
                return NextResponse.redirect(new URL("/login", req.url));
            }
        }
    }
    
    return NextResponse.next();
}

export const config = {
    matcher: [
        '/cart/:path*',
        '/checkout/:path*',
        '/wishlist/:path*',
        '/orders/:path*',
        '/brands/:path*',
        '/categories/:path*',
        '/products/:path*',
        '/productdetails/:path*',
    ],
};
